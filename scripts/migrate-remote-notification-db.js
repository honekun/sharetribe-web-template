#!/usr/bin/env node
'use strict';

// `yarn db:migrate-remote`: apply the AV notification / shipping-label DB
// migrations to a REMOTE database (e.g. a Render free Postgres) from a
// developer machine.
//
// Why this exists: Render's free tier can't run pre-deploy commands, so the
// migrations can't run on the box. This connects to the database's *external*
// URL over SSL (the app's own pool in server/services/postgres.js sets no TLS,
// so `yarn db:migrate` can't reach an external managed DB) and applies every
// server/migrations/*.sql file in filename order. All migrations are idempotent
// (IF NOT EXISTS), so re-running on every schema change is safe.
//
// Connection URL resolution (first match wins):
//   1. --url=<postgres-url> CLI flag
//   2. TEST_DATABASE_URL  (loaded from .env.test.local)
//   3. DATABASE_URL
//
// Use the database's EXTERNAL URL — a Render *internal* URL (host `dpg-…-a`
// with no domain) is only reachable from inside Render's network, so from a
// laptop it fails with `getaddrinfo ENOTFOUND`.
//
// Release and Render-database steps: docs/operations/release-guide.md.

const fs = require('fs');
const path = require('path');
const { Pool } = require('pg');

const REPO_ROOT = path.resolve(__dirname, '..');
const MIGRATIONS_DIR = path.join(REPO_ROOT, 'server', 'migrations');

// Best-effort load of local-only env (.env.test.local holds test creds).
try {
  require('dotenv').config({ path: path.join(REPO_ROOT, '.env.test.local') });
} catch (_) {
  /* dotenv optional; env may already be set */
}

function resolveConnectionString() {
  const flag = process.argv.find(a => a.startsWith('--url='));
  if (flag) return flag.slice('--url='.length);
  return process.env.TEST_DATABASE_URL || process.env.DATABASE_URL || null;
}

// Managed Postgres (Render/Heroku) needs SSL on the external endpoint; local
// containers don't. Detect localhost so the same script works for both.
function sslFor(connectionString) {
  let host = '';
  try {
    host = new URL(connectionString).hostname;
  } catch (_) {
    /* non-URL DSN — assume remote */
  }
  const isLocal = ['localhost', '127.0.0.1', '::1'].includes(host);
  return isLocal ? false : { rejectUnauthorized: false };
}

function maskUrl(connectionString) {
  try {
    const u = new URL(connectionString);
    return `${u.protocol}//${u.username ? '***:***@' : ''}${u.hostname}:${u.port || '5432'}${
      u.pathname
    }`;
  } catch (_) {
    return '(unparseable DSN)';
  }
}

async function main() {
  const connectionString = resolveConnectionString();
  if (!connectionString) {
    console.error(
      'No database URL. Add TEST_DATABASE_URL=<render external url> to .env.test.local, ' +
        'or pass --url=<postgres-url>.'
    );
    process.exit(1);
  }

  const files = fs
    .readdirSync(MIGRATIONS_DIR)
    .filter(name => name.endsWith('.sql'))
    .sort();
  if (files.length === 0) {
    console.error(`No .sql migrations found in ${MIGRATIONS_DIR}`);
    process.exit(1);
  }

  console.log(`Target : ${maskUrl(connectionString)}`);
  console.log(
    `SSL    : ${sslFor(connectionString) ? 'on (rejectUnauthorized:false)' : 'off (local)'}`
  );
  console.log(`Applying ${files.length} migration(s) from server/migrations/\n`);

  const pool = new Pool({
    connectionString,
    ssl: sslFor(connectionString),
    application_name: 'av-migrate-remote',
    connectionTimeoutMillis: 15000, // fail fast on a bad host/URL instead of hanging
  });

  try {
    for (const file of files) {
      const sql = fs.readFileSync(path.join(MIGRATIONS_DIR, file), 'utf8');
      await pool.query(sql);
      console.log(`  ✓ ${file}`);
    }
    console.log('\nAll migrations applied successfully.');
  } catch (err) {
    // A refused localhost connection is an AggregateError with an empty message.
    console.error(`\nMigration failed: ${err.message || err.code || err}`);
    process.exitCode = 1;
  } finally {
    await pool.end();
  }
}

main();
