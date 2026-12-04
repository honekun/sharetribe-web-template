# Pending work

This directory contains decisions, rollout work, engineering changes that are still open, and one
explicitly requested future-use component record. Completed work belongs in the current
implementation guides linked from [`docs/README.md`](../README.md), not in a historical archive
inside `docs/`.

Last reviewed: 2026-12-04 (launch closed; release documentation reduced to the
[release guide](../operations/release-guide.md)).

The [2026-11-06 custom-code audit](../audits/2026-11-06-custom-code-audit.md) is the remediation
register for its findings. All are resolved in code and merged to `main` (PR #142, `7c0a106c2`) and
reach Live with the next release below. Remove the report and its links once that release is out.

## Release and operations

- **Next release to Live.** Heroku runs v72 (`76e55bc8d`, the upstream v12.6.0 merge, 2026-11-06).
  Everything merged to `main` since, including the audit fixes, ships with the next release; follow
  the [release guide](../operations/release-guide.md). It brings migration
  `010_listing_publication_completion.sql`, so apply it to the Live database before deploying (guide
  §3 step 3). On Test, also check that a pickup order shows no **Generar guía** control. Re-apply
  `engines.node` `24.x` if a later upstream sync broadens it again.
- Live follow-ups left from the launch:
  - **Apex deep links.** GoDaddy's forward only covers `/`: `https://archivovintach.com/s` and every
    other apex path return `404` (re-checked 2026-12-04). Make the forward keep the path, or move
    DNS to a provider that can point the apex at Heroku and add an app-side redirect to `www`.
  - **Error monitoring.** Create a Sentry project and set `REACT_APP_SENTRY_DSN` on Heroku (needs a
    rebuild); production has no error monitoring without it.
  - **Operator accounts.** A Live operator account, and its email in `BULK_IMPORT_OPERATOR_EMAILS`
    (and `SHIPPING_LABEL_OPERATOR_EMAILS` if support must retry a seller's label) on Heroku.
  - **Legal review** of the terms of service and privacy policy: Brevo marketing consent, Stripe,
    and eShip address sharing.
  - **Tracking emails on Live.** They were on in Test for the release tests and are off on Heroku.
    To turn them on, see release guide §7 step 5 and [eShip](../integrations/eship.md).
- Synchronize the retained [Spanish shareable draft](../shareable/pending/operator-guide-es.html)
  with every section of the canonical [operator guide](../operator-guide.md), then verify its table
  of contents and section count before distribution. Until then, keep it in the pending directory
  and retain its visible warning.
- Keep production Heroku at one web dyno while bulk-import coordination remains in process. The
  current limit is documented in [operations/scaling](../operations/scaling.md); implementation
  options are in [pending scaling](scaling.md).
- Smoke-test Brevo lifecycle campaigns against Live data before setting
  `AV_BREVO_CAMPAIGNS_ENABLED=true`.
- Console/code mismatches found in the 2026-11-26 operator-guide review (Test checked; confirm
  Live):
  - Tag filters now query `meta_tags` to match the `metadata` `tags` field (code fixed 2026-11-26;
    ships with the next release).
  - The `tipoTienda` user field must be **public**: store-type tags read it from the author's public
    data. Test was switched to public on 2026-12-04, but its one stored value (a Tienda with
    `vintage`) is still in private data and has to be moved to public data by hand; Console does not
    move it. Live is still **private** (checked 2026-12-04): switch it and move its stored values
    the same way.
  - The Console value of `Topbar.custom.leftOneHref` is still `?pub_tags=mas-nuevo`, overriding the
    fixed default, and `mas-nuevo` is not a `tags` option. Retarget it to `?meta_tags=<tag>` with an
    existing tag (operator guide §6).

## Product and integration decisions

- [Listings sheet](listings-sheet-proposal.md) — proposal for an in-site spreadsheet that creates
  many listings with validated dropdowns, instead of the CSV/ZIP bulk import. Awaiting client
  approval; no development has started.
- Per-seller provider commission override — **implemented 2026-10-23** as a Console `metadata` user
  field `avCommissionPercentage` (0–25 %, percentage only, \$15 fixed fee always charged, no end
  date; [design](../superpowers/specs/2026-08-14-per-seller-commission-override-design.md)). Created
  in **Test** on 2026-12-04 (Number 0–25, metadata, both user types). Remaining: create it in
  **Live** (operator guide §19.6, "One-time setup"), then verify one seller in Test end to end.
- [WhatsApp hardening](notifications.md) — recipient direction, consent, Graph API version, delivery
  status, transition coverage, phone validation, and template governance. WhatsApp notifications are
  release-locked out of the first release; keep `AV_WHATSAPP_NOTIFICATIONS_ENABLED=false` until the
  blocking items are resolved and a reviewed code change removes the lock.
- [Bidding and offer acceptance](bidding.md) — choose a supported product/transaction model before
  implementation. Transaction-process changes require explicit approval and corresponding hosted
  process updates.
- [eShip policy and reconciliation](eship.md) — decide purchased-label cancellation/refund cost
  ownership and reconcile IVA before considering automatic label purchase.
- [Bulk-import horizontal scaling](scaling.md) — shared coordination or a durable worker, plus a
  durable atomic per-row claim for idempotency, only when more than one web process or restart-safe
  imports are required.

## Completion rule

When an item is finished:

1. Update the relevant current guide with the behavior operators or developers must know.
2. Remove the completed item from this directory.
3. Rely on Git history for superseded plans and audit narratives; do not add an archive back under
   `docs/`.
