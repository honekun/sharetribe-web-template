# Archivo Vintach documentation

This directory documents the current implementation and work that is still pending. Open audit
findings live in [audits/](audits/README.md) for team review and remediation. Superseded plans,
completed checklists, and resolved audit histories are intentionally excluded; Git history is the
archive.

## Canonical operator documentation

- [Operator guide](operator-guide.md) — the complete, non-technical source of truth for marketplace
  operators. Update this file first when operator-visible behavior changes.
- [Shareable editions and generator](shareable/) — derived HTML editions. The English HTML is
  rebuilt from `operator-guide.md`; the retained Spanish draft is isolated under
  `shareable/pending/` until its scope and section count are synchronized with the canonical guide.
- [Brand reference](data/brand.csv) and [category-to-package-size rules](data/categoria-paquete.csv)
  — data referenced by the guide and implementation.

## Current implementation

### Operations

- [Release guide](operations/release-guide.md) — test on Render, release to Heroku, roll back,
  replace the Render database, and set up an environment again
- [Single-process and scaling constraints](operations/scaling.md)
- [Test accounts](operations/test-accounts.md) — Render staging and local

### Application features

- [Bulk listing importer](implementation/bulk-import.md)

### Integrations

- [eShip shipping](integrations/eship.md)
- [Notification PostgreSQL](integrations/notification-postgres.md)
- [Brevo email and consent](integrations/brevo.md)
- [Brevo Spanish templates](integrations/brevo-templates-es.md)
- [WhatsApp](integrations/whatsapp.md)
- [Instagram feed](integrations/instagram.md)

### Technical reference

- [Sharetribe hosted-assets API](reference/hosted-assets.md)
- [Spanish marketplace-text reference](reference/marketplace-texts-es.md)
- [Spanish Email-text reference](reference/email-texts-es.md)

## Pending work

The [2026-11-06 custom-code audit](audits/2026-11-06-custom-code-audit.md) records security,
performance, architecture, dependency, and upstream-cleanup findings. All are resolved in code and
merged to `main` (PR #142) and ship to Live with the next release.

Start with the [pending-work index](pending/README.md). It contains actionable open topics and the
explicitly retained future-use record:

- [WhatsApp and notification hardening](pending/notifications.md)
- [Bidding and offer-acceptance research](pending/bidding.md)
- [eShip policy and reconciliation](pending/eship.md)
- [Bulk-import horizontal scaling](pending/scaling.md)
