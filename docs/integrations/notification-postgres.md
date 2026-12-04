# Notification PostgreSQL Setup

The notification event poller requires PostgreSQL for four related guarantees:

- a durable cursor and recent-event set that survive application replacement; and
- a session-level advisory lock that elects one active poller across all web processes; and
- an atomic notification-delivery ledger that deduplicates provider sends across replay and
  concurrent workers; and
- durable campaign jobs, marketing consent/suppression, first-party engagement, and Brevo webhook
  audit; and
- idempotent eShip pickup-event claims and native Sharetribe tracking-email outcomes.

Every deployed process may start the poller coordinator, but only the process holding the PostgreSQL
lock schedules Integration API polling. The other processes remain standbys and retry leadership
every 30 seconds.

## 1. Local setup with Docker

Prerequisites:

- Docker Desktop or another Docker Engine with Compose v2;
- port `5432` available on the host; and
- project dependencies installed with `yarn install`.

Start PostgreSQL, wait for its health check, and apply the idempotent schema migration:

```sh
yarn db:setup
```

The command creates a persistent Docker volume and a development-only database:

```text
database: archivo_vintach
user:     archivo_vintach
password: archivo_vintach_dev
port:     5432
```

To use the regular server commands, add this server-only value to `.env.development`; do not use it
in a `REACT_APP_*` variable:

```sh
DATABASE_URL=postgresql://archivo_vintach:archivo_vintach_dev@localhost:5432/archivo_vintach
```

The regular development frontend/API pair does not run the notification poller. If you prefer not to
edit `.env.development`, use the production-like SSR helper; it supplies the container URL:

```sh
yarn run dev-server:notifications
```

This also requires the Sharetribe Integration API and relevant Brevo/WhatsApp variables. Enable the
poller and explicitly enable or disable each channel:

```sh
AV_NOTIFICATIONS_ENABLED=true
AV_WELCOME_EMAIL_NOTIFICATIONS_ENABLED=true
AV_BREVO_CAMPAIGNS_ENABLED=false
AV_WHATSAPP_NOTIFICATIONS_ENABLED=false
AV_ESHIP_TRACKING_EMAILS_ENABLED=false
```

## 2. Local database commands

```sh
yarn db:setup    # Start the container, wait until healthy, and migrate
yarn db:up       # Start an already initialized container
yarn db:migrate  # Apply the schema using DATABASE_URL
yarn db:migrate-remote  # Same, over SSL, to a remote DB's External URL (TEST_DATABASE_URL or --url=)
yarn db:status   # Show container and health status
yarn db:verify   # Verify leadership, cursor restoration, and atomic delivery claims
yarn db:down     # Stop the container; preserve the database volume
```

The Compose service mounts `server/migrations/` into the official PostgreSQL image for first-time
initialization. `yarn db:setup` also runs every `.sql` migration in filename order, so existing
volumes receive future idempotent changes.

Inspect the shared cursor and current owner:

```sh
docker compose exec postgres psql \
  -U archivo_vintach \
  -d archivo_vintach \
  -c "SELECT poller_name, last_sequence_id, owner_id, owner_acquired_at, heartbeat_at, updated_at FROM av_notification_event_poller_state;"
```

Expected ownership logs include:

```text
[eventPoller] Leadership acquired owner=HOST:PID:LEASE_UUID lock=731747821
[eventPoller] Active owner=HOST:PID:LEASE_UUID; lastSequenceId=...
[eventPoller] Standby owner=HOST:PID; PostgreSQL leader lock is held elsewhere
```

Inspect delivery outcomes without exposing the full retry payload:

```sh
yarn notifications:list
yarn notifications:list failed
yarn notifications:list unknown
```

Inspect campaign job counts without exposing recipient or template parameters:

```sh
docker compose exec postgres psql \
  -U archivo_vintach \
  -d archivo_vintach \
  -c "SELECT campaign, status, COUNT(*) FROM av_notification_jobs GROUP BY campaign, status ORDER BY campaign, status;"
```

Retry a definite failure:

```sh
yarn notifications:retry NOTIFICATION_KEY
```

An `unknown` outcome means the HTTP request ended without a definitive provider response. Check the
Brevo or Meta dashboard first. Only when a resend is known to be safe should the operator
acknowledge the ambiguity:

```sh
yarn notifications:retry NOTIFICATION_KEY --confirm-unknown
```

The same acknowledgement can recover a `processing` claim only after it is older than
`AV_NOTIFICATION_STALE_CLAIM_MINUTES` (default 15), preventing a retry from racing a live sender.

**Promotional retries are re-evaluated, not replayed** (audit A08, `server/services/notificationRetry.js`).
Essential mail (seller welcome, transactional) is resent from its stored payload. A promotional
campaign email — recognised by its template name or campaign tag — is routed through
`notificationCampaignService.retryPromotionalDelivery`, which:

1. refuses while `AV_BREVO_CAMPAIGNS_ENABLED` is off, and keeps the `--confirm-unknown` gate;
2. finds the single campaign job behind the delivery (campaign, recipient, and
   `COALESCE(trigger_event_id, job_key)`), refusing when none or several match. Any job status but
   `cancelled` qualifies, because the delivery row decides whether a retry is allowed: a send that
   crashed leaves its job `processing`, and the stale-claim recovery later finishes that job as
   `sent` (its own delivery claim is deduplicated) while the delivery stays `processing`;
3. runs `evaluateJob` — the same function normal processing uses — against current data: the user's
   current email, consent and suppression for that address, the 2-per-7-days frequency cap (leaving
   out the job's own row, so an unconfirmed recovered `sent` cannot cap its own retry), and the
   campaign's listing/transaction state;
4. rebuilds the email from current data and refuses if its notification key no longer matches the
   stored one, or if the template id is not configured;
5. sends through the delivery ledger and records the outcome on the job (`recordRetryOutcome`), so a
   sent retry counts toward the frequency cap.

Any refusal prints its reason (for example `marketing_consent_missing`,
`recipient_email_changed`, `campaign_no_longer_eligible`, `promotional_frequency_cap` with the
earliest retry time) and changes nothing. `retryNotification` itself refuses promotional payloads,
so the stored-payload path cannot be used for them by mistake. A retry claim also refreshes the
stored payload with the one actually sent.

## 3. Readiness and backlog metrics

`GET /api/notifications/readiness` is the public deployment probe. It returns only
`{"ready":true}` with HTTP `200`, or `{"ready":false}` with HTTP `503`, so configuration names,
database state, backlog counts, and metrics are not exposed.

The public probe does bounded work (audit A10, `getPublicNotificationReadiness`): the flag
configuration plus **one catalog query** — the poller-state row, `to_regclass` for every required
table, and the newest migration's column (`av_listing_publications.completed_at`, migration 010). It
never counts or groups the delivery, job, consent, label, or tracking tables. Concurrent probes share
one query and the answer is cached for 10 seconds, so a probe flood cannot drain the small
PostgreSQL pool the poller and shipping code use. A database or migration failure still answers
`503`.

Detailed diagnostics require the server-only `AV_NOTIFICATION_READINESS_TOKEN`:

```sh
curl -H "Authorization: Bearer $AV_NOTIFICATION_READINESS_TOKEN" \
  https://MARKETPLACE_HOST/api/notifications/readiness/details
```

The protected response (computed with the same migration check plus the per-status counts,
coalesced and cached for 5 seconds) distinguishes:

- shared event poller, shipping-label capability, seller welcome, Brevo campaign, and WhatsApp flags
  plus the eShip tracking-email flag and missing variable names;
- database migration, active ownership, heartbeat, and current sequence ID;
- notification delivery, delayed-job, shipping-label attempt, and eShip tracking-email counts by
  outcome, plus the marketing-preference count; and
- pages/events processed, sequence lag in remaining events, oldest observed event age, page-bound
  state, and repeated-error counters.

The poller drains up to `AV_EVENT_POLLER_MAX_PAGES_PER_POLL` 100-event pages in one tick (default
10), waiting `AV_EVENT_POLLER_PAGE_DELAY_MS` between full pages (default 250 ms). It emits
`[notificationAlert]` when the page bound is reached, the oldest observed event exceeds
`AV_EVENT_POLLER_LAG_ALERT_MS` (default 15 minutes), or errors repeat. Route that marker to the
production alerting system.

## 4. Production setup

Each environment has its own database. Production (Heroku, Sharetribe Live) reuses the add-on that
served the Heroku Test phase. Its Test contents were backed up (`b007`) and fully reset at the
2026-10-12 cutover, so no Test poller cursor, delivery claim, campaign job, consent record, or
shipping-label attempt entered Live (see the [Heroku runbook](../operations/heroku-deployment.md)).
Test (Render) uses its own Render Postgres, migrated from a local machine with
`yarn db:migrate-remote` over the External URL. The Render web service connects through the Internal
URL, because the app's pool sets no TLS. Never truncate selected tables, and never attach one
populated database to both Test and Live.

1. Provision a durable managed PostgreSQL database.
2. Set its server-only `DATABASE_URL` on every web process. All processes must use the same
   database.
3. Set a strong, environment-specific `AV_NOTIFICATION_READINESS_TOKEN`, then set
   `AV_NOTIFICATIONS_ENABLED`, `AV_SHIPPING_LABELS_ENABLED`, and
   `AV_ESHIP_TRACKING_EMAILS_ENABLED` explicitly. Any enabled capability starts the shared event
   poller. When notifications are enabled, explicitly set seller welcome, Brevo campaign, and
   WhatsApp flags. Labels and tracking email require eShip and Integration API credentials; tracking
   email also requires `ESHIP_WEBHOOK_SECRET`. Automatic label purchase remains separately
   controlled by `ESHIP_LABEL_AUTOBUY`. Incomplete production configuration prevents startup.
4. Add the provider's required TLS parameters to the connection URL, such as `sslmode=require`,
   according to that provider's certificate guidance.
5. Run `yarn db:migrate` as a release/pre-deploy command before the new application version starts.
6. Deploy and confirm that readiness is `200`, exactly one process logs `Leadership acquired`, and
   all others log `Standby`.
7. Query `av_notification_event_poller_state` and confirm that `heartbeat_at` and `last_sequence_id`
   advance.
8. Replace the active process and confirm a standby acquires leadership and continues from the
   stored sequence ID.

`AV_DATABASE_POOL_MAX` defaults to `5` and must be at least `2`: the leader holds one connection for
the advisory lock while cursor reads and writes use another connection.

PostgreSQL session advisory locks are held until explicitly released or until the database session
ends, so a crashed process releases leadership automatically. See the
[PostgreSQL advisory-lock reference](https://www.postgresql.org/docs/current/functions-admin.html#FUNCTIONS-ADVISORY-LOCKS)
and the [Docker Official PostgreSQL image documentation](https://hub.docker.com/_/postgres).

## 5. Failure behavior

- In production, enabling notifications, shipping labels, or eShip tracking email without
  `DATABASE_URL` prevents the application from starting. A configured but unmigrated database causes
  readiness and poller failures until `yarn db:migrate` completes.
- In non-production, a temporary database or leadership failure may be logged and retried, but the
  poller never runs without PostgreSQL coordination.
- If the leader's dedicated PostgreSQL connection fails, its polling timers stop. PostgreSQL
  releases the session lock and a standby can take over.
- Cursor updates include the current owner ID. A stale process cannot overwrite the new leader's
  cursor after ownership changes.
- A definite provider rejection is stored as `failed`; selected retryable responses receive one
  bounded automatic retry.
- Marketing withdrawal/provider suppression cancels pending promotional jobs. Claimed marketing jobs
  recheck consent, email identity, the weekly cap, and live campaign/resource state before send;
  operator retries of promotional deliveries run the same checks (`evaluateJob`).
- Publish-triggered campaign work is recoverable (audit A09, migration
  `010_listing_publication_completion.sql`). `av_listing_publications` records the first observation
  and, separately, `completed_at`. A row without `completed_at` is claimed again on the poller's
  replay or the listing's next event and its scheduling re-run — seller inactivity job, signup
  cancellation, matching-listing fanout — all idempotent and keyed by the first observation, so
  nothing is duplicated. A deleted author or listing (404) completes with nothing scheduled; after
  five attempts the row is completed as `abandoned_after_retries` so a permanent failure cannot stall
  the poller. A digest that was already sent is not reopened for a late append. The matching digest
  stays the one after the first observation until that digest's day is over; a replay on a later
  day (after an outage) joins the next 09:00 digest instead of creating an already-due job keyed to
  a past day (`publicationDigestAt`). Rows that existed before the migration are marked complete
  once, when the column is added.
- Campaign jobs left in `processing` by a worker restart are reclaimed after
  `AV_NOTIFICATION_STALE_CLAIM_MINUTES`; the delivery ledger then deduplicates any provider send
  that completed before the interruption.
- eShip tracking events are unique per shipment/event, reclaimed after a stale processing claim, and
  retried with a bounded exponential delay. Before retrying a transition, the worker reconciles
  Sharetribe transition history so a successful email is not sent twice after a database-finalize
  interruption.
- A provider request with no definitive response is stored as `unknown` and never automatically
  retried. PostgreSQL cannot atomically commit a third-party HTTP request, so operator
  reconciliation remains required for this outcome.
- The delivery payload supports operator retry and can contain recipient data. Restrict database and
  command access and apply the project's privacy/retention policy.
