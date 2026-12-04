# Release guide

How to ship a change to production, step by step. Every release is tested on **Render** (Test) first
and then rebuilt on **Heroku** (Live). §6 covers the Render database, which expires every 30 days;
§7 covers setting up an environment again from nothing.

## Environments

|                | Test                                                                   | Live                                                                   |
| -------------- | ---------------------------------------------------------------------- | ---------------------------------------------------------------------- |
| Host           | Render, `https://archivo-vintach.onrender.com/`                        | Heroku `archivo-vintach-marketplace`, `https://www.archivovintach.com` |
| Sharetribe     | Test (`archivovintach-test`)                                           | Live (`archivovintach`)                                                |
| Stripe / eShip | Test mode / QA                                                         | Live mode / production                                                 |
| Database       | Free Render Postgres `archivovintach_v122026`, expires 2027-01-03 (§6) | Heroku Postgres `essential-0`, daily backup at 04:00 Mexico City       |
| Deploys from   | `main` on GitHub                                                       | `git push heroku main:main`                                            |
| Search engines | Kept out (`AV_NOINDEX=true`)                                           | Indexed                                                                |

State on 2026-12-04: Live runs v72 (`76e55bc8d`, deployed 2026-11-06), and its database has
migrations 001–009. The next release brings migration 010, so it needs §3 step 3.

Rules for every release:

- **Never create accounts, listings or orders on `www`**: that is real money and real users. Test on
  Render or locally with the [test accounts](test-accounts.md).
- **`REACT_APP_*` values are compiled into the browser bundle.** Changing one needs a new build, and
  a build made with Test values never goes to Heroku: no pipeline promotion, no slug copy. Heroku is
  never switched to Test, not even to roll back.
- **One web process** on both hosts: bulk-import state is in memory ([scaling](scaling.md)).
- Keep `AV_WHATSAPP_NOTIFICATIONS_ENABLED`, `AV_BREVO_CAMPAIGNS_ENABLED` and `ESHIP_LABEL_AUTOBUY`
  `false` until their [pending](../pending/README.md) items close.
- Never put secrets, database URLs or customer data in a ticket, chat, commit or this file.

## 1. Prepare the release

1. Merge the reviewed pull request into `main` and pull it. The worktree must be clean.
2. Run the gates. All must pass:

   ```sh
   CI=true yarn test-ci        # without CI=true the client half watches and never exits
   yarn format-ci
   yarn av-translation-check
   yarn run config-check
   yarn run env-template-check
   yarn run build
   ```

3. Record the release: `git rev-parse HEAD` and `git rev-parse HEAD^{tree}`.
4. See what Live is missing: `heroku releases -n 1 --app archivo-vintach-marketplace` shows the
   deployed commit; then `git log --oneline <that-sha>..main`. Note:
   - **New files in `server/migrations/`.** They go to both databases before the new code runs (§2
     step 2, §3 step 3), so they must be additive: the code already running must keep working with
     them.
   - **New variables in `.env-template`.** Set them on both hosts before building.
   - **Hosted Console changes** the code expects. Make them in Test first, then Live (§3 step 1).
   - **Operator-visible changes.** Update `docs/operator-guide.md` and run
     `node docs/shareable/build-shareable-guide.js`.

## 2. Test on Render

1. Check the Render database is alive. It expires 30 days after it is created (date in the table
   above); if it is close to or past that date, replace it first (§6).
2. If the release adds migrations, apply them to the Test database from your checkout:
   `yarn db:migrate-remote`. It reads `TEST_DATABASE_URL` from `.env.test.local` and prints the
   target host; check it.
3. Set any new variables on Render, then deploy `main` (Render builds it on push; use **Manual
   Deploy** if it didn't start). A cold start can take a minute.
4. Check the deploy:
   - `GET /api/notifications/readiness` returns `200`, and `GET /api/brevo/health` returns `200`;
   - the Render logs show one `Leadership acquired` line and no repeating errors;
   - the browser bundle carries `pk_test_`, never `pk_live_`.
5. Test what changed with the [test accounts](test-accounts.md), and the purchase path on every
   release:

   - search and filters, signup and login, creating and editing a listing;
   - checkout with an eShip QA quote (Express and Estándar), a Stripe test-card purchase, and the
     order breakdown: provider commission, a customer-only shipping fee, and
     `protectedData.avShipping` on the transaction;
   - as the seller, **Generar guía** then **Descargar guía** (QA labels say "Test Label" or "SIN
     VALOR"); clicking again must not buy a second label;
   - **Contactar AV** for an `especial` item or a seller with no shipping origin;
   - bulk import as a regular seller and as a `BULK_IMPORT_OPERATOR_EMAILS` user, if it changed;
   - no `CSP:` violation in the browser console or the logs.

   Sharetribe's Test emails link to `archivovintach-test.mysharetribe-test.com`, not Render. Open
   the same path on Render instead.

6. Stop if anything fails in buying, payment, payout, shipping price, or with a duplicate email or
   label. Fix it and start again from §1.

## 3. Release to Heroku (Live)

Release the commit that passed §2.

1. **Console.** Repeat in Sharetribe Live every hosted change made in Test (pages, fields,
   categories, translations, email texts), then compare the two:

   ```sh
   yarn run config:compare <test-client-id> <live-client-id>
   ```

   Transaction processes are not compared. Push and alias process changes to Live the same way as to
   Test, and check with `flex-cli process list -m archivovintach`.

2. **Variables.** Set new variables with
   `heroku config:set NAME=value --app archivo-vintach-marketplace`. A `REACT_APP_*` value only
   reaches the browser with the build in step 4.
3. **Migrations.** If the release adds migrations, apply them to the Live database **before**
   deploying, from your checkout of the release commit:

   ```sh
   yarn db:migrate-remote --url="$(heroku config:get DATABASE_URL --app archivo-vintach-marketplace)"
   ```

   Check that the printed target is the Heroku host, not Render. Pass `--url`: exporting
   `DATABASE_URL` is not enough, because `TEST_DATABASE_URL` from `.env.test.local` takes
   precedence. Don't use `heroku run yarn db:migrate` here: it runs the code that is already
   deployed, whose `server/migrations/` doesn't have the new files. Readiness checks for the newest
   migration, so new code without it reports `503`.

4. **Deploy.**

   ```sh
   git push heroku main:main
   ```

   Heroku builds with `heroku-postbuild` (`yarn build`) and the Live variables. If nothing new is
   pushed (only a `REACT_APP_*` variable changed), push an empty commit; its tree
   (`git rev-parse HEAD^{tree}`) must equal the tested one.

5. Note the new release number: `heroku releases -n 1 --app archivo-vintach-marketplace`.

## 4. Verify Live

Right after the deploy:

- `curl -s https://www.archivovintach.com/api/notifications/readiness` returns `{"ready":true}`;
- `heroku logs --tail --app archivo-vintach-marketplace` shows a clean boot, one
  `Leadership acquired`, and no `5xx`, `H1x`, `R14` or `CSP:` lines;
- the browser bundle carries `pk_live_` and the Live client ID, never `pk_test_`;
- the pages the release changed work on `www`, signed out and signed in. Look, don't buy: no test
  orders or listings on Live.

When it passes, the release is the latest known-good one for §5.

## 5. Roll back

```sh
heroku releases --app archivo-vintach-marketplace
heroku rollback vNN --app archivo-vintach-marketplace
```

A rollback restores both the build and the config variables of that release.

- Roll back only to a release built with Live variables: **v48 or later**. v37–v47 still carry Test
  values in their bundle.
- Migrations are additive, so older code runs on the newer schema. Never roll the database back.
- If the failed release took a payment or bought a label, reconcile it in Stripe or eShip before
  retrying.

## 6. Replace the Render test database

A free Render Postgres expires 30 days after it is created and then stops accepting connections
(`Connection terminated unexpectedly`). Replace it a few days before the date shown in the Render
dashboard. Only the Instagram token is carried over: the poller restarts from its 10-minute
lookback, and the old delivery ledger, consent records, rate-limit rows and label attempts are Test
data that is dropped.

1. In the Render dashboard, create a free PostgreSQL in the web service's region (Oregon). If Render
   refuses a second free database, delete the expired one first.
2. Put the new database's **External** URL (host `dpg-…-a.oregon-postgres.render.com`) in
   `TEST_DATABASE_URL` in `.env.test.local` and run `yarn db:migrate-remote`
   (`scripts/migrate-remote-notification-db.js`; `--url=<postgres-url>` overrides the variable). It
   connects over SSL and prints a ✓ per migration. A `getaddrinfo ENOTFOUND dpg-…-a` error means the
   **Internal** URL was used: it has no domain and resolves only inside Render.
3. Copy the stored Instagram token from production. Render's `INSTAGRAM_ACCESS_TOKEN` seed has
   expired, and the token is never printed:

   ```sh
   TEST_DATABASE_URL="$(grep '^TEST_DATABASE_URL=' .env.test.local | cut -d= -f2-)"
   HEROKU_DB="$(heroku config:get DATABASE_URL -a archivo-vintach-marketplace)"
   test -n "$TEST_DATABASE_URL" && test -n "$HEROKU_DB" && echo ok
   psql "$HEROKU_DB" -c "COPY (SELECT * FROM av_instagram_token WHERE token_name='default') TO STDOUT" |
     psql "$TEST_DATABASE_URL" -c "COPY av_instagram_token FROM STDIN"   # expect COPY 1
   ```

   An empty variable makes `psql` fall back to a local socket (`/tmp/.s.PGSQL.5432`), hence the `ok`
   check.

4. On the Render web service, set `DATABASE_URL` to the new **Internal** URL (host `dpg-…-a`, no
   domain) and redeploy. The app's pool sets no TLS, so the External URL fails there.
5. Check that `GET /api/notifications/readiness` returns `200` and `GET /api/instagram/feed` returns
   `{"ok":true,…}`. Then update the database name and expiry date in the table at the top of this
   file.

## 7. Set up an environment again

Only needed if an app or database has to be recreated: a new Heroku app, a new Render service, or a
new Live marketplace. The 2026-10-12 launch converted a Test-mode Heroku app to Live in place; its
full record is in Git history (`git log -- docs/operations/heroku-deployment.md`).

1. **App and database.** Heroku: `heroku create <app> --region us`,
   `heroku addons:create heroku-postgresql:essential-0 --app <app>`, then
   `heroku pg:backups:schedule DATABASE_URL --at '04:00 America/Mexico_City' --app <app>`. Render: a
   web service on `main` and a free Postgres (§6). Don't set `NODE_ENV`, `PORT` or, on Heroku,
   `DATABASE_URL` yourself. On Render, set `NODE_VERSION=24` or delete it (a leftover `22.x` fails
   the build).
2. **Every guarded feature off** before the first boot, so no poller starts before the database is
   ready:

   ```sh
   AV_NOTIFICATIONS_ENABLED=false AV_SHIPPING_LABELS_ENABLED=false
   AV_WELCOME_EMAIL_NOTIFICATIONS_ENABLED=false AV_ESHIP_TRACKING_EMAILS_ENABLED=false
   AV_BREVO_CAMPAIGNS_ENABLED=false AV_WHATSAPP_NOTIFICATIONS_ENABLED=false ESHIP_LABEL_AUTOBUY=false
   ```

3. **Every variable from `.env-template`** (operator guide §18 explains each). Both environments
   need `REACT_APP_ENV=production`, `REACT_APP_SHARETRIBE_USING_SSL=true` and `REACT_APP_CSP=block`.
   `SERVER_SHARETRIBE_TRUST_PROXY` is a hop count, never `true`: `1` on Heroku, `3` on Render
   (Cloudflare plus an internal proxy). Environment-bound values all come from the same side:

   | Setting                                     | Test (Render)                                 | Live (Heroku)                                  |
   | ------------------------------------------- | --------------------------------------------- | ---------------------------------------------- |
   | Marketplace and Integration API             | Sharetribe Test applications                  | Sharetribe Live applications                   |
   | Stripe                                      | `pk_test_…` here, `sk_test_…` in Test Console | `pk_live_…` here, `sk_live_…` in Live Console  |
   | `REACT_APP_MARKETPLACE_ROOT_URL`            | `https://archivo-vintach.onrender.com`        | `https://www.archivovintach.com`               |
   | eShip                                       | QA base URL and key                           | Production base URL and key; debug flags unset |
   | `ESHIP_WEBHOOK_SECRET`, Brevo, social login | Test values                                   | Live values                                    |
   | `AV_NOINDEX`                                | `true`                                        | Unset                                          |

4. **Build, then migrate.** Deploy, then migrate: on Render with `yarn db:migrate-remote` (§6), on a
   new Heroku app with `heroku run yarn db:migrate` (its deployed code already has every migration).
   Copy the `av_instagram_token` row from a working database (§6 step 3) or mint a new token
   ([Instagram](../integrations/instagram.md)).
5. **Turn features on** once readiness passes: `AV_NOTIFICATIONS_ENABLED`,
   `AV_SHIPPING_LABELS_ENABLED` and `AV_WELCOME_EMAIL_NOTIFICATIONS_ENABLED` to `true`. Tracking
   emails (`AV_ESHIP_TRACKING_EMAILS_ENABLED`) also need the hosted `default-purchase` with the
   `eship-picked-up-*` transitions, `ESHIP_WEBHOOK_SECRET`, and the eShip dashboard webhook sending
   the `X-AV-Webhook-Secret` header; turn the flag on before saving the webhook, because the
   endpoint returns `404` while it is off ([eShip](../integrations/eship.md)).
6. **Sharetribe Console** (new Live marketplace): recreate the hosted configuration from Test and
   confirm with `config:compare`; push the transaction processes in `ext/transaction-processes/` and
   their aliases; create the Marketplace and Integration applications; set the Stripe secret key;
   verify the outgoing-email domain; add the social-login callbacks for the site's host. Never copy
   users, listings, transactions or database rows from Test. Console's Marketplace URL is not where
   the app's address lives: that is `REACT_APP_MARKETPLACE_ROOT_URL` plus the host's domain.
7. **Stripe live account.** Until Connect's platform profile is approved, no seller can set up
   payouts. In live mode: complete the platform profile (business model **Marketplace**; buyers
   purchase from the platform and sellers are paid out individually; onboarding hosted by Stripe;
   own dashboard built with the API; the platform is responsible for refunds and disputes; statement
   name **ARCHIVO VINTACH**). Under Connect → Payouts → External accounts, require a bank account
   and allow no debit cards. Enable Accounts V1
   (<https://dashboard.stripe.com/settings/features/feat_accounts_v1_support>), and set the
   platform's own payout schedule to Manual.
8. **Domain** (Live). `heroku domains:add` for `www.archivovintach.com` and `archivovintach.com`. At
   GoDaddy, point `www` with a CNAME to the target `heroku domains` shows, forward the apex (301) to
   `https://www.archivovintach.com`, and leave the Google Workspace MX and SPF records alone. Then
   run `heroku certs:auto:refresh` and wait until `heroku certs:auto` shows `www` issued.
