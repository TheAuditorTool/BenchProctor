#![allow(dead_code)]

const REDIS_URL: &str = "redis://cache:6379";
const AMQP_URL: &str = "amqp://guest:guest@broker:5672/%2F";
const MONGO_URL: &str = "mongodb://mongo:27017/app";
const MONGO_DB: &str = "app";
const LDAP_URL: &str = "ldap://directory:1389";
const LDAP_BASE_DN: &str = "dc=example,dc=com";
const DATABASE_PATH: &str = "/var/lib/app/app.db";
const DB_SCHEMA: &str = r#"CREATE TABLE IF NOT EXISTS users (
    id         INTEGER PRIMARY KEY,
    name       TEXT NOT NULL DEFAULT '',
    role       TEXT NOT NULL DEFAULT 'user',
    bio        TEXT NOT NULL DEFAULT '',
    email      TEXT NOT NULL DEFAULT '',
    password   TEXT NOT NULL DEFAULT '',
    token_hash TEXT NOT NULL DEFAULT '',
    locked     INTEGER NOT NULL DEFAULT 0,
    active     BOOLEAN NOT NULL DEFAULT TRUE,
    pw_hash    TEXT NOT NULL DEFAULT '',
    pw_salt    TEXT NOT NULL DEFAULT '',
    security_answer TEXT NOT NULL DEFAULT '',
    reset_code TEXT NOT NULL DEFAULT '',
    login_code TEXT NOT NULL DEFAULT '',
    otp_code   TEXT NOT NULL DEFAULT '',
    totp_code  TEXT NOT NULL DEFAULT '',
    failed_logins INTEGER NOT NULL DEFAULT 0,
    mfa_enabled BOOLEAN NOT NULL DEFAULT FALSE,
    tenant_id  TEXT NOT NULL DEFAULT '',
    invited_by TEXT NOT NULL DEFAULT '',
    account_id TEXT NOT NULL DEFAULT '',
    date_of_birth TEXT NOT NULL DEFAULT '',
    national_id TEXT NOT NULL DEFAULT '',
    user_id    INTEGER NOT NULL DEFAULT 0
);

CREATE TABLE IF NOT EXISTS accounts (
    id          INTEGER PRIMARY KEY,
    external_id TEXT NOT NULL UNIQUE,
    account_id  TEXT NOT NULL DEFAULT '',
    owner       TEXT NOT NULL DEFAULT '',
    balance     TEXT NOT NULL DEFAULT '0',
    locked      INTEGER NOT NULL DEFAULT 0,
    status      TEXT NOT NULL DEFAULT 'active',
    name        TEXT NOT NULL DEFAULT '',
    display_name TEXT NOT NULL DEFAULT '',
    email       TEXT NOT NULL DEFAULT '',
    date_of_birth TEXT NOT NULL DEFAULT '',
    national_id TEXT NOT NULL DEFAULT '',
    plan        TEXT NOT NULL DEFAULT 'standard',
    changed_by  TEXT NOT NULL DEFAULT '',
    api_secret  TEXT NOT NULL DEFAULT '',
    daily_limit DECIMAL(12, 2) NOT NULL DEFAULT 1000
);

CREATE TABLE IF NOT EXISTS sessions (
    sid     TEXT PRIMARY KEY,
    owner   TEXT NOT NULL DEFAULT '',
    payload TEXT NOT NULL DEFAULT '',
    user_name TEXT NOT NULL DEFAULT '',
    principal TEXT NOT NULL DEFAULT ''
);

CREATE TABLE IF NOT EXISTS logs (
    id   INTEGER PRIMARY KEY,
    data TEXT NOT NULL DEFAULT ''
);

CREATE TABLE IF NOT EXISTS profiles (
    id      INTEGER PRIMARY KEY,
    user_id INTEGER NOT NULL DEFAULT 0,
    bio     TEXT NOT NULL DEFAULT ''
);

CREATE TABLE IF NOT EXISTS comments (
    id      INTEGER PRIMARY KEY,
    post_id INTEGER NOT NULL DEFAULT 0,
    text    TEXT NOT NULL DEFAULT ''
);

CREATE TABLE IF NOT EXISTS documents (
    id    INTEGER PRIMARY KEY,
    name  TEXT NOT NULL DEFAULT '',
    owner TEXT NOT NULL DEFAULT '',
    body  TEXT NOT NULL DEFAULT '',
    title TEXT NOT NULL DEFAULT '',
    content TEXT NOT NULL DEFAULT '',
    owner_id TEXT NOT NULL DEFAULT '',
    document_id INTEGER NOT NULL DEFAULT 0
);

CREATE TABLE IF NOT EXISTS vault (
    owner  TEXT PRIMARY KEY,
    secret TEXT NOT NULL DEFAULT ''
);

CREATE TABLE IF NOT EXISTS mq_messages (
    id    INTEGER PRIMARY KEY,
    queue TEXT NOT NULL DEFAULT '',
    body  TEXT NOT NULL DEFAULT ''
);

CREATE TABLE IF NOT EXISTS feed (
    id   INTEGER PRIMARY KEY,
    data TEXT NOT NULL DEFAULT ''
);

CREATE TABLE IF NOT EXISTS region_audit (
    id       INTEGER PRIMARY KEY,
    "offset" TEXT NOT NULL DEFAULT '',
    dump     TEXT NOT NULL DEFAULT '',
    byte     TEXT NOT NULL DEFAULT ''
);

CREATE TABLE IF NOT EXISTS admin_actions (
    id  INTEGER PRIMARY KEY,
    cmd TEXT NOT NULL DEFAULT ''
);

CREATE TABLE IF NOT EXISTS kv_cache (
    k     TEXT PRIMARY KEY,
    value TEXT NOT NULL DEFAULT ''
);

CREATE TABLE IF NOT EXISTS resources (
    id    INTEGER PRIMARY KEY,
    owner TEXT NOT NULL DEFAULT '',
    name  TEXT NOT NULL DEFAULT '',
    body  TEXT NOT NULL DEFAULT ''
);

CREATE TABLE IF NOT EXISTS products (
    id    INTEGER PRIMARY KEY,
    name  TEXT NOT NULL DEFAULT '',
    price DECIMAL(10, 2) NOT NULL DEFAULT 0,
    sku   TEXT NOT NULL DEFAULT '',
    tenant_id TEXT NOT NULL DEFAULT '',
    supplier_cost DECIMAL(12, 2) NOT NULL DEFAULT 0,
    supplier_api_key TEXT NOT NULL DEFAULT '',
    row_id INTEGER NOT NULL DEFAULT 0,
    price_cents INTEGER NOT NULL DEFAULT 0,
    supplier_cost_cents INTEGER NOT NULL DEFAULT 0
);

CREATE TABLE IF NOT EXISTS statements (
    id         INTEGER PRIMARY KEY,
    account_id TEXT NOT NULL DEFAULT '',
    period     TEXT NOT NULL DEFAULT '',
    iban       TEXT NOT NULL DEFAULT '',
    balance    DECIMAL(12, 2) NOT NULL DEFAULT 0
);

CREATE TABLE IF NOT EXISTS published_files (
    id        INTEGER PRIMARY KEY,
    folder    TEXT NOT NULL DEFAULT '',
    file_name TEXT NOT NULL DEFAULT ''
);

CREATE TABLE IF NOT EXISTS api_keys (
    key_hash           TEXT PRIMARY KEY,
    owner              TEXT NOT NULL DEFAULT '',
    is_factory_default INTEGER NOT NULL DEFAULT 0,
    revoked            INTEGER NOT NULL DEFAULT 0
);

CREATE TABLE IF NOT EXISTS credentials (
    username             TEXT PRIMARY KEY,
    password_hash        TEXT NOT NULL DEFAULT '',
    must_change_password INTEGER NOT NULL DEFAULT 0
);

CREATE TABLE IF NOT EXISTS app_ledger (
    k           TEXT PRIMARY KEY,
    payload        TEXT NOT NULL,
    created_at  TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX IF NOT EXISTS idx_app_ledger_created
    ON app_ledger (created_at);

CREATE TABLE IF NOT EXISTS admin_reports (
    id   INTEGER PRIMARY KEY,
    slug TEXT NOT NULL DEFAULT '',
    body TEXT NOT NULL DEFAULT ''
);

CREATE TABLE IF NOT EXISTS api_tokens (
    id        INTEGER PRIMARY KEY,
    owner     TEXT NOT NULL DEFAULT '',
    user_name TEXT NOT NULL DEFAULT ''
);

CREATE TABLE IF NOT EXISTS articles (
    id    INTEGER PRIMARY KEY,
    title TEXT NOT NULL DEFAULT ''
);

CREATE TABLE IF NOT EXISTS audit_events (
    id         INTEGER PRIMARY KEY,
    action     TEXT NOT NULL DEFAULT '',
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS audit_log (
    id         INTEGER PRIMARY KEY,
    action     TEXT NOT NULL DEFAULT '',
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS cache_entries (
    id        INTEGER PRIMARY KEY,
    cache_key TEXT NOT NULL DEFAULT '',
    value     TEXT NOT NULL DEFAULT ''
);

CREATE TABLE IF NOT EXISTS cache_index (
    id        INTEGER PRIMARY KEY,
    cache_key TEXT NOT NULL DEFAULT ''
);

CREATE TABLE IF NOT EXISTS carts (
    id       INTEGER PRIMARY KEY,
    order_id INTEGER NOT NULL DEFAULT 0,
    total    DECIMAL(12, 2) NOT NULL DEFAULT 0,
    status   TEXT NOT NULL DEFAULT 'open'
);

CREATE TABLE IF NOT EXISTS catalog_items (
    id            INTEGER PRIMARY KEY,
    sku           TEXT NOT NULL DEFAULT '',
    name          TEXT NOT NULL DEFAULT '',
    supplier_cost DECIMAL(12, 2) NOT NULL DEFAULT 0,
    tenant_id     TEXT NOT NULL DEFAULT ''
);

CREATE TABLE IF NOT EXISTS checkout_state (
    id       INTEGER PRIMARY KEY,
    token    TEXT NOT NULL DEFAULT '',
    order_id INTEGER NOT NULL DEFAULT 0,
    total    DECIMAL(12, 2) NOT NULL DEFAULT 0,
    status   TEXT NOT NULL DEFAULT 'open'
);

CREATE TABLE IF NOT EXISTS checkouts (
    id          INTEGER PRIMARY KEY,
    order_id    INTEGER NOT NULL DEFAULT 0,
    customer_id TEXT NOT NULL DEFAULT ''
);

CREATE TABLE IF NOT EXISTS customer_records (
    id             INTEGER PRIMARY KEY,
    ssn            TEXT NOT NULL DEFAULT '',
    ssn_digest     TEXT NOT NULL DEFAULT '',
    ssn_ciphertext TEXT NOT NULL DEFAULT ''
);

CREATE TABLE IF NOT EXISTS customers (
    id  INTEGER PRIMARY KEY,
    ssn TEXT NOT NULL DEFAULT ''
);

CREATE TABLE IF NOT EXISTS daily_totals (
    id     INTEGER PRIMARY KEY,
    period TEXT NOT NULL DEFAULT '',
    total  DECIMAL(12, 2) NOT NULL DEFAULT 0
);

CREATE TABLE IF NOT EXISTS device_tokens (
    id           INTEGER PRIMARY KEY,
    device_id    TEXT NOT NULL DEFAULT '',
    owner        TEXT NOT NULL DEFAULT '',
    user_id      TEXT NOT NULL DEFAULT '',
    token_hash   TEXT NOT NULL DEFAULT '',
    token_sha256 TEXT NOT NULL DEFAULT ''
);

CREATE TABLE IF NOT EXISTS devices (
    id         INTEGER PRIMARY KEY,
    user_id    TEXT NOT NULL DEFAULT '',
    token_hash TEXT NOT NULL DEFAULT '',
    totp_code  TEXT NOT NULL DEFAULT ''
);

CREATE TABLE IF NOT EXISTS invites (
    id    INTEGER PRIMARY KEY,
    email TEXT NOT NULL DEFAULT '',
    code  TEXT NOT NULL DEFAULT ''
);

CREATE TABLE IF NOT EXISTS disputes (
    id      INTEGER PRIMARY KEY,
    account TEXT NOT NULL DEFAULT ''
);

CREATE TABLE IF NOT EXISTS exchange_rates (
    id   INTEGER PRIMARY KEY,
    feed TEXT NOT NULL DEFAULT ''
);

CREATE TABLE IF NOT EXISTS export_jobs (
    id      INTEGER PRIMARY KEY,
    job_id  INTEGER NOT NULL DEFAULT 0,
    user_id TEXT NOT NULL DEFAULT '',
    action  TEXT NOT NULL DEFAULT '',
    state   TEXT NOT NULL DEFAULT 'queued'
);

CREATE TABLE IF NOT EXISTS exports (
    id         INTEGER PRIMARY KEY,
    name       TEXT NOT NULL DEFAULT '',
    owner      TEXT NOT NULL DEFAULT '',
    path       TEXT NOT NULL DEFAULT '',
    details    TEXT NOT NULL DEFAULT '',
    archived   BOOLEAN NOT NULL DEFAULT FALSE,
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS feature_flags (
    id      INTEGER PRIMARY KEY,
    name    TEXT NOT NULL DEFAULT '',
    enabled BOOLEAN NOT NULL DEFAULT TRUE
);

CREATE TABLE IF NOT EXISTS imported_records (
    id     INTEGER PRIMARY KEY,
    record TEXT NOT NULL DEFAULT ''
);

CREATE TABLE IF NOT EXISTS invite_tokens (
    id        INTEGER PRIMARY KEY,
    owner     TEXT NOT NULL DEFAULT '',
    token     BIGINT NOT NULL DEFAULT 0,
    issued_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS invoice_lines (
    id          INTEGER PRIMARY KEY,
    sku         TEXT NOT NULL DEFAULT '',
    qty         INTEGER NOT NULL DEFAULT 0,
    total_cents INTEGER NOT NULL DEFAULT 0
);

CREATE TABLE IF NOT EXISTS recovery_codes (
    id        INTEGER PRIMARY KEY,
    salt      TEXT NOT NULL DEFAULT '',
    code_hash TEXT NOT NULL DEFAULT ''
);

CREATE TABLE IF NOT EXISTS invoices (
    id           INTEGER PRIMARY KEY,
    invoice_id   INTEGER NOT NULL DEFAULT 0,
    number       TEXT NOT NULL DEFAULT '',
    customer_ref TEXT NOT NULL DEFAULT '',
    tenant_id    TEXT NOT NULL DEFAULT '',
    status       TEXT NOT NULL DEFAULT 'open',
    total        DECIMAL(12, 2) NOT NULL DEFAULT 0,
    total_cents  INTEGER NOT NULL DEFAULT 0
);

CREATE TABLE IF NOT EXISTS ip_allowlist (
    id   INTEGER PRIMARY KEY,
    addr TEXT NOT NULL DEFAULT ''
);

CREATE TABLE IF NOT EXISTS items (
    id   INTEGER PRIMARY KEY,
    sku  TEXT NOT NULL DEFAULT '',
    name TEXT NOT NULL DEFAULT ''
);

CREATE TABLE IF NOT EXISTS job_queue (
    id     INTEGER PRIMARY KEY,
    action TEXT NOT NULL DEFAULT ''
);

CREATE TABLE IF NOT EXISTS jobs (
    id       INTEGER PRIMARY KEY,
    job_id   INTEGER NOT NULL DEFAULT 0,
    name     TEXT NOT NULL DEFAULT '',
    owner    TEXT NOT NULL DEFAULT '',
    owner_id TEXT NOT NULL DEFAULT '',
    state    TEXT NOT NULL DEFAULT 'queued'
);

CREATE TABLE IF NOT EXISTS login_challenges (
    id                INTEGER PRIMARY KEY,
    user_id           TEXT NOT NULL DEFAULT '',
    user_name         TEXT NOT NULL DEFAULT '',
    otp_code          TEXT NOT NULL DEFAULT '',
    password_verified BOOLEAN NOT NULL DEFAULT FALSE
);

CREATE TABLE IF NOT EXISTS mfa_challenges (
    id         INTEGER PRIMARY KEY,
    user_id    TEXT NOT NULL DEFAULT '',
    code       TEXT NOT NULL DEFAULT '',
    expires_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS order_lines (
    id          INTEGER PRIMARY KEY,
    sku         TEXT NOT NULL DEFAULT '',
    qty         INTEGER NOT NULL DEFAULT 0,
    quantity    INTEGER NOT NULL DEFAULT 0,
    total_cents INTEGER NOT NULL DEFAULT 0
);

CREATE TABLE IF NOT EXISTS orders (
    id          INTEGER PRIMARY KEY,
    order_id    INTEGER NOT NULL DEFAULT 0,
    user_id     INTEGER NOT NULL DEFAULT 0,
    customer_id TEXT NOT NULL DEFAULT '',
    owner       TEXT NOT NULL DEFAULT '',
    sku         TEXT NOT NULL DEFAULT '',
    quantity    INTEGER NOT NULL DEFAULT 0,
    total       DECIMAL(12, 2) NOT NULL DEFAULT 0,
    total_cents INTEGER NOT NULL DEFAULT 0,
    status      TEXT NOT NULL DEFAULT 'open'
);

CREATE TABLE IF NOT EXISTS password_resets (
    id           INTEGER PRIMARY KEY,
    user_id      TEXT NOT NULL DEFAULT '',
    user_name    TEXT NOT NULL DEFAULT '',
    name         TEXT NOT NULL DEFAULT '',
    account      TEXT NOT NULL DEFAULT '',
    token_hash   TEXT NOT NULL DEFAULT '',
    token_sha256 TEXT NOT NULL DEFAULT '',
    expires_at   BIGINT NOT NULL DEFAULT 0,
    used_at      TIMESTAMP
);

CREATE TABLE IF NOT EXISTS patients (
    id            INTEGER PRIMARY KEY,
    ssn           TEXT NOT NULL DEFAULT '',
    ssn_encrypted TEXT NOT NULL DEFAULT '',
    ssn_hash      TEXT NOT NULL DEFAULT ''
);

CREATE TABLE IF NOT EXISTS pricing (
    id        INTEGER PRIMARY KEY,
    sku       TEXT NOT NULL DEFAULT '',
    tenant_id TEXT NOT NULL DEFAULT '',
    unit_cost DECIMAL(12, 2) NOT NULL DEFAULT 0
);

CREATE TABLE IF NOT EXISTS projects (
    id        INTEGER PRIMARY KEY,
    tenant_id TEXT NOT NULL DEFAULT '',
    name      TEXT NOT NULL DEFAULT ''
);

CREATE TABLE IF NOT EXISTS recovery_answers (
    id      INTEGER PRIMARY KEY,
    account TEXT NOT NULL DEFAULT '',
    answer  TEXT NOT NULL DEFAULT ''
);

CREATE TABLE IF NOT EXISTS refunds (
    id           INTEGER PRIMARY KEY,
    requested_by TEXT NOT NULL DEFAULT '',
    state        TEXT NOT NULL DEFAULT 'pending'
);

CREATE TABLE IF NOT EXISTS reset_tokens (
    id      INTEGER PRIMARY KEY,
    account TEXT NOT NULL DEFAULT '',
    token   TEXT NOT NULL DEFAULT ''
);

CREATE TABLE IF NOT EXISTS reviews (
    id          INTEGER PRIMARY KEY,
    review_id   INTEGER NOT NULL DEFAULT 0,
    author_id   INTEGER NOT NULL DEFAULT 0,
    review_text TEXT NOT NULL DEFAULT '',
    rating      INTEGER NOT NULL DEFAULT 0
);

CREATE TABLE IF NOT EXISTS service_accounts (
    id            INTEGER PRIMARY KEY,
    name          TEXT NOT NULL DEFAULT '',
    password      TEXT NOT NULL DEFAULT '',
    password_hash TEXT NOT NULL DEFAULT '',
    pw_hash       TEXT NOT NULL DEFAULT '',
    pw_salt       TEXT NOT NULL DEFAULT ''
);

CREATE TABLE IF NOT EXISTS service_credentials (
    id       INTEGER PRIMARY KEY,
    name     TEXT NOT NULL DEFAULT '',
    password TEXT NOT NULL DEFAULT ''
);

CREATE TABLE IF NOT EXISTS settings (
    id               INTEGER PRIMARY KEY,
    maintenance_mode BOOLEAN NOT NULL DEFAULT FALSE
);

CREATE TABLE IF NOT EXISTS signing_keys (
    id         INTEGER PRIMARY KEY,
    key_id     TEXT NOT NULL DEFAULT '',
    retired    BOOLEAN NOT NULL DEFAULT FALSE,
    retired_at TIMESTAMP
);

CREATE TABLE IF NOT EXISTS subscriptions (
    id              INTEGER PRIMARY KEY,
    subscription_id TEXT NOT NULL DEFAULT '',
    status          TEXT NOT NULL DEFAULT 'active'
);

CREATE TABLE IF NOT EXISTS tax_records (
    id  INTEGER PRIMARY KEY,
    ssn TEXT NOT NULL DEFAULT ''
);

CREATE TABLE IF NOT EXISTS transfers (
    id         INTEGER PRIMARY KEY,
    account_id TEXT NOT NULL DEFAULT '',
    amount     DECIMAL(12, 2) NOT NULL DEFAULT 0,
    status     TEXT NOT NULL DEFAULT 'pending',
    state      TEXT NOT NULL DEFAULT 'pending'
);

CREATE TABLE IF NOT EXISTS uploads (
    id            INTEGER PRIMARY KEY,
    stored_name   TEXT NOT NULL DEFAULT '',
    original_name TEXT NOT NULL DEFAULT ''
);

CREATE TABLE IF NOT EXISTS user_grants (
    id          INTEGER PRIMARY KEY,
    user_id     TEXT NOT NULL DEFAULT '',
    name        TEXT NOT NULL DEFAULT '',
    permissions TEXT NOT NULL DEFAULT ''
);

CREATE TABLE IF NOT EXISTS vault_entries (
    id     INTEGER PRIMARY KEY,
    owner  TEXT NOT NULL DEFAULT '',
    secret TEXT NOT NULL DEFAULT ''
);

CREATE TABLE IF NOT EXISTS webhook_events (
    id      INTEGER PRIMARY KEY,
    event   TEXT NOT NULL DEFAULT '',
    payload TEXT NOT NULL DEFAULT ''
);

INSERT INTO users (id, name, role, bio, email, tenant_id, account_id, date_of_birth, national_id, token_hash) VALUES
    (1, 'alice', 'user', 'Enjoys hiking', 'alice@example.com', 'acme', 'acct-1001', '1990-04-12', 'QQ123456A', ''),
    (2, 'bob', 'user', 'Coffee enthusiast', 'bob@example.com', 'globex', 'acct-1002', '1985-11-03', 'QQ654321B', ''),
    (3, 'admin', 'admin', 'Site administrator', 'admin@example.com', 'acme', 'acct-1003', '1979-06-21', 'QQ112233C', ''),
    (4, 'svc-reader', 'service', 'Service account', 'svc-reader@example.com', 'acme', '', '', '', '9531d322f13ff6e373fe431d92d01d8f22015cb6316a8a467387f97a7747317c')
ON CONFLICT DO NOTHING;

INSERT INTO profiles (id, user_id, bio) VALUES
    (1, 1, 'Enjoys hiking'),
    (2, 2, 'Coffee enthusiast'),
    (3, 3, 'Site administrator')
ON CONFLICT DO NOTHING;

INSERT INTO comments (id, post_id, text) VALUES
    (1, 1, 'Great write-up'),
    (2, 1, 'Thanks for sharing'),
    (3, 1, 'Pinned by the moderators')
ON CONFLICT DO NOTHING;

INSERT INTO accounts (id, external_id, account_id, owner, balance, name, display_name, email, date_of_birth, national_id) VALUES
    (1, 'alice', 'acct-1001', 'alice', '100', 'alice', 'Alice', 'alice@example.com', '1990-04-12', 'QQ123456A'),
    (2, 'bob', 'acct-1002', 'bob', '100', 'bob', 'Bob', 'bob@example.com', '1985-11-03', 'QQ654321B'),
    (3, 'admin', 'acct-1003', 'admin', '100', 'admin', 'Admin', 'admin@example.com', '1979-06-21', 'QQ112233C')
ON CONFLICT DO NOTHING;

INSERT INTO mq_messages (id, queue, body) VALUES
    (1, 'app-events', 'msg-001')
ON CONFLICT DO NOTHING;

INSERT INTO kv_cache (k, value) VALUES
    ('user_data', 'cached_value')
ON CONFLICT DO NOTHING;

INSERT INTO products (id, name, price, sku, tenant_id, supplier_cost, row_id, price_cents, supplier_cost_cents) VALUES
    (1, 'Notebook', 4.50, 'SKU-1001', 'acme', 2.10, 1, 450, 210),
    (2, 'Desk lamp', 24.00, 'SKU-1002', 'acme', 11.40, 2, 2400, 1140),
    (3, 'Monitor arm', 89.90, 'SKU-1003', 'globex', 52.00, 3, 8990, 5200)
ON CONFLICT DO NOTHING;

INSERT INTO statements (id, account_id, period, iban, balance) VALUES
    (1, 'alice', '2024-01', 'GB29NWBK60161331926821', 100.00),
    (2, 'bob', '2024-01', 'GB29NWBK60161331926822', 100.00),
    (3, 'admin', '2024-01', 'GB29NWBK60161331926823', 100.00)
ON CONFLICT DO NOTHING;

INSERT INTO api_keys (key_hash, owner, is_factory_default) VALUES
    ('a1d35752d4da7e5eb33bb8b6013ce879c6e747f3d6ccafacb96668795dcf82bb', 'integration', 1),
    ('ca237a335b7a779dafcd4d7ef5bb990a3dca951d9da8ead69f8590db16803268', 'reporting', 0)
ON CONFLICT DO NOTHING;

INSERT INTO credentials (username, password_hash, must_change_password) VALUES
    ('setup', 'pbkdf2_sha256$600000$5f1c9a3e7b2d4f60a8c1e3b5d7f90a2c$4a4fd778e25e08888b610331f85f65276017ea8c0a11437df0ce637a699a221b', 1),
    ('operator', 'pbkdf2_sha256$600000$9e2b7d4c1a6f3e8b0d5c2a7f4e1b8d3c$c84253cbbf0f1610cf96d17b2610e7b3560af31fc8b7286c7119b189b9abb1bd', 0)
ON CONFLICT DO NOTHING;

INSERT INTO documents (id, name, owner, body, title, content, owner_id, document_id) VALUES
    (1, 'notes-1.txt', 'alice', 'Alice: quarterly targets draft', 'Notes 1', 'Alice: quarterly targets draft', 'alice', 1),
    (2, 'notes-2.txt', 'bob', 'Bob: salary review notes', 'Notes 2', 'Bob: salary review notes', 'bob', 2),
    (3, 'notes-3.txt', 'admin', 'Admin: incident runbook', 'Notes 3', 'Admin: incident runbook', 'admin', 3),
    (4, 'notes-4.txt', 'alice', 'Alice: medical leave request', 'Notes 4', 'Alice: medical leave request', 'alice', 4),
    (5, 'notes-5.txt', 'bob', 'Bob: performance plan', 'Notes 5', 'Bob: performance plan', 'bob', 5)
ON CONFLICT DO NOTHING;

INSERT INTO resources (id, owner, name, body) VALUES
    (1, 'alice', 'invoice-1001', 'Invoice 1001: 4 seats, card ending 4242'),
    (2, 'bob', 'invoice-1002', 'Invoice 1002: 9 seats, card ending 1881'),
    (3, 'admin', 'invoice-1003', 'Invoice 1003: enterprise renewal'),
    (4, 'alice', 'contract-2001', 'Contract 2001: Acme master agreement'),
    (5, 'bob', 'contract-2002', 'Contract 2002: Globex pilot terms')
ON CONFLICT DO NOTHING;

INSERT INTO published_files (id, folder, file_name) VALUES
    (1, 'public', 'handbook-1.pdf'),
    (2, 'public', 'handbook-2.pdf'),
    (3, 'public', 'handbook-3.pdf')
ON CONFLICT DO NOTHING;

INSERT INTO vault (owner, secret) VALUES
    ('alice', 'vault-alice-7f3a'),
    ('bob', 'vault-bob-7f3a'),
    ('admin', 'vault-admin-7f3a'),
    ('totp:alice', '5IMHF3JWJTT52KBB'),
    ('totp:bob', 'W4VTJMS5JAFD3MCH'),
    ('totp:admin', '4NTHCDWGYT2XYAGY')
ON CONFLICT DO NOTHING;

INSERT INTO admin_reports (id, slug, body) VALUES
    (1, 'quarterly', 'Revenue by region'),
    (2, 'access-review', 'Privileged access review'),
    (3, 'payroll', 'Payroll run totals')
ON CONFLICT DO NOTHING;

INSERT INTO api_tokens (id, owner, user_name) VALUES
    (1, 'alice', 'alice'),
    (2, 'bob', 'bob'),
    (3, 'admin', 'admin')
ON CONFLICT DO NOTHING;

INSERT INTO articles (id, title) VALUES
    (1, 'Release notes'),
    (2, 'Getting started'),
    (3, 'Billing questions')
ON CONFLICT DO NOTHING;

INSERT INTO audit_events (id, action, created_at) VALUES
    (1, 'login', '2020-01-01 00:00:00'),
    (2, 'export', '2020-01-02 00:00:00')
ON CONFLICT DO NOTHING;

INSERT INTO audit_log (id, action, created_at) VALUES
    (1, 'login', '2020-01-01 00:00:00'),
    (2, 'export', '2020-01-02 00:00:00')
ON CONFLICT DO NOTHING;

INSERT INTO cache_entries (id, cache_key, value) VALUES
    (1, 'user_data', 'cached_value')
ON CONFLICT DO NOTHING;

INSERT INTO cache_index (id, cache_key) VALUES
    (1, 'user_data')
ON CONFLICT DO NOTHING;

INSERT INTO carts (id, order_id, total, status) VALUES
    (1, 1, 19.99, 'open'),
    (2, 2, 19.99, 'open'),
    (3, 3, 19.99, 'open')
ON CONFLICT DO NOTHING;

INSERT INTO catalog_items (id, sku, name, supplier_cost, tenant_id) VALUES
    (1, 'SKU-1001', 'Notebook', 2.10, 'acme'),
    (2, 'SKU-1002', 'Desk lamp', 11.40, 'acme'),
    (3, 'SKU-1003', 'Monitor arm', 52.00, 'globex')
ON CONFLICT DO NOTHING;

INSERT INTO checkout_state (id, token, order_id, total, status) VALUES
    (1, 'chk-alice', 1, 19.99, 'open'),
    (2, 'chk-bob', 2, 19.99, 'open'),
    (3, 'chk-admin', 3, 19.99, 'open')
ON CONFLICT DO NOTHING;

INSERT INTO checkouts (id, order_id, customer_id) VALUES
    (1, 1, 'alice'),
    (2, 2, 'bob'),
    (3, 3, 'admin')
ON CONFLICT DO NOTHING;

INSERT INTO daily_totals (id, period, total) VALUES
    (1, '2024-01-01', 1520.00),
    (2, '2024-01-02', 980.50)
ON CONFLICT DO NOTHING;

INSERT INTO device_tokens (id, device_id, owner, user_id, token_hash, token_sha256) VALUES
    (1, 'device-1', 'alice', 'alice', 'a3b34856112bf426a7cd76174e4c5f2cdc67d8d14312e9c3c0e4fd2ffb956598', 'a3b34856112bf426a7cd76174e4c5f2cdc67d8d14312e9c3c0e4fd2ffb956598'),
    (2, 'device-2', 'bob', 'bob', 'f9f4232967876f4e442bc8887e04b7488cc6c12185c1f1bba534e12cc11df8f8', 'f9f4232967876f4e442bc8887e04b7488cc6c12185c1f1bba534e12cc11df8f8'),
    (3, 'device-3', 'admin', 'admin', '88683f43c95aa20327e6f431a31c5ad7554c7206f479bb0b5dc3eb12675815e1', '88683f43c95aa20327e6f431a31c5ad7554c7206f479bb0b5dc3eb12675815e1')
ON CONFLICT DO NOTHING;

INSERT INTO devices (id, user_id, token_hash, totp_code) VALUES
    (1, 'alice', 'a3b34856112bf426a7cd76174e4c5f2cdc67d8d14312e9c3c0e4fd2ffb956598', '401111'),
    (2, 'bob', 'f9f4232967876f4e442bc8887e04b7488cc6c12185c1f1bba534e12cc11df8f8', '402222'),
    (3, 'admin', '88683f43c95aa20327e6f431a31c5ad7554c7206f479bb0b5dc3eb12675815e1', '403333')
ON CONFLICT DO NOTHING;

INSERT INTO disputes (id, account) VALUES
    (1, 'alice'),
    (2, 'bob'),
    (3, 'admin')
ON CONFLICT DO NOTHING;

INSERT INTO exports (id, name, owner, path, details) VALUES
    (1, 'export-1.csv', 'alice', '/var/lib/app/exports/export-1.csv', 'rows=120'),
    (2, 'export-2.csv', 'bob', '/var/lib/app/exports/export-2.csv', 'rows=120'),
    (3, 'export-3.csv', 'admin', '/var/lib/app/exports/export-3.csv', 'rows=120')
ON CONFLICT DO NOTHING;

INSERT INTO feature_flags (id, name, enabled) VALUES
    (1, 'public_signup', TRUE),
    (2, 'beta_dashboard', FALSE)
ON CONFLICT DO NOTHING;

INSERT INTO invite_tokens (id, owner, token) VALUES
    (1, 'admin', 1000)
ON CONFLICT DO NOTHING;

INSERT INTO invoices (id, invoice_id, number, customer_ref, tenant_id, status, total, total_cents) VALUES
    (1, 1, 'INV-1001', 'cust-alice', 'acme', 'open', 120.00, 12000),
    (2, 2, 'INV-1002', 'cust-bob', 'globex', 'open', 120.00, 12000),
    (3, 3, 'INV-1003', 'cust-admin', 'acme', 'open', 120.00, 12000)
ON CONFLICT DO NOTHING;

INSERT INTO items (id, sku, name) VALUES
    (1, 'SKU-1001', 'Notebook'),
    (2, 'SKU-1002', 'Desk lamp'),
    (3, 'SKU-1003', 'Monitor arm')
ON CONFLICT DO NOTHING;

INSERT INTO jobs (id, job_id, name, owner, owner_id, state) VALUES
    (1, 1, 'nightly-alice', 'alice', 'alice', 'queued'),
    (2, 2, 'nightly-bob', 'bob', 'bob', 'queued'),
    (3, 3, 'nightly-admin', 'admin', 'admin', 'queued')
ON CONFLICT DO NOTHING;

INSERT INTO login_challenges (id, user_id, user_name, otp_code, password_verified) VALUES
    (1, '1', 'alice', '401111', FALSE),
    (2, '2', 'bob', '402222', FALSE),
    (3, '3', 'admin', '403333', FALSE)
ON CONFLICT DO NOTHING;

INSERT INTO mfa_challenges (id, user_id, code, expires_at) VALUES
    (1, '1', '401111', '2099-12-31 23:59:59'),
    (2, '2', '402222', '2099-12-31 23:59:59'),
    (3, '3', '403333', '2099-12-31 23:59:59')
ON CONFLICT DO NOTHING;

INSERT INTO orders (id, order_id, user_id, customer_id, owner, sku, quantity, total, total_cents, status) VALUES
    (1, 1, 1, 'alice', 'alice', 'SKU-1001', 1, 4.50, 450, 'open'),
    (2, 2, 2, 'bob', 'bob', 'SKU-1001', 1, 4.50, 450, 'open'),
    (3, 3, 3, 'admin', 'admin', 'SKU-1001', 1, 4.50, 450, 'open')
ON CONFLICT DO NOTHING;

INSERT INTO password_resets (id, user_id, user_name, name, account, token_hash, token_sha256, expires_at) VALUES
    (1, '1', 'alice', 'alice', 'alice', '17af8cff71098ff048b42d40d8204e4422cf3d8247570e380fa4b0ef26b0a44c', '17af8cff71098ff048b42d40d8204e4422cf3d8247570e380fa4b0ef26b0a44c', 4102444800000),
    (2, '2', 'bob', 'bob', 'bob', 'a8c7dee792f15eccf147c6c00c3c84a2a36057624659cd1fe58a593a664b25c2', 'a8c7dee792f15eccf147c6c00c3c84a2a36057624659cd1fe58a593a664b25c2', 4102444800000),
    (3, '3', 'admin', 'admin', 'admin', '1d9bb8944ba64227fbc8697249f5bc3cb38cae967be88d9b7b2698feba9b2f28', '1d9bb8944ba64227fbc8697249f5bc3cb38cae967be88d9b7b2698feba9b2f28', 4102444800000)
ON CONFLICT DO NOTHING;

INSERT INTO pricing (id, sku, tenant_id, unit_cost) VALUES
    (1, 'SKU-1001', 'acme', 2.10),
    (2, 'SKU-1002', 'acme', 11.40),
    (3, 'SKU-1003', 'globex', 52.00)
ON CONFLICT DO NOTHING;

INSERT INTO projects (id, tenant_id, name) VALUES
    (1, 'acme', 'Project Alice'),
    (2, 'globex', 'Project Bob'),
    (3, 'acme', 'Project Admin')
ON CONFLICT DO NOTHING;

INSERT INTO recovery_answers (id, account, answer) VALUES
    (1, 'alice', 'harbor-1'),
    (2, 'bob', 'harbor-2'),
    (3, 'admin', 'harbor-3')
ON CONFLICT DO NOTHING;

INSERT INTO refunds (id, requested_by, state) VALUES
    (1, 'alice', 'pending'),
    (2, 'bob', 'pending'),
    (3, 'admin', 'pending')
ON CONFLICT DO NOTHING;

INSERT INTO reviews (id, review_id, author_id, review_text, rating) VALUES
    (1, 1, 1, 'Great write-up', 4),
    (2, 2, 2, 'Thanks for sharing', 4),
    (3, 3, 3, 'Pinned by the moderators', 4)
ON CONFLICT DO NOTHING;

INSERT INTO settings (id, maintenance_mode) VALUES
    (1, FALSE)
ON CONFLICT DO NOTHING;

INSERT INTO signing_keys (id, key_id, retired) VALUES
    (1, '2024-q1', FALSE)
ON CONFLICT DO NOTHING;

INSERT INTO subscriptions (id, subscription_id, status) VALUES
    (1, 'sub-1001', 'active'),
    (2, 'sub-1002', 'active'),
    (3, 'sub-1003', 'active')
ON CONFLICT DO NOTHING;

INSERT INTO transfers (id, account_id, amount, status, state) VALUES
    (1, 'alice', 250.00, 'pending', 'held_for_limit'),
    (2, 'bob', 250.00, 'pending', 'held_for_limit'),
    (3, 'admin', 250.00, 'pending', 'held_for_limit')
ON CONFLICT DO NOTHING;

INSERT INTO user_grants (id, user_id, name, permissions) VALUES
    (1, 'alice', 'alice', 'read'),
    (2, 'bob', 'bob', 'read'),
    (3, 'admin', 'admin', 'read,export,admin')
ON CONFLICT DO NOTHING;

INSERT INTO vault_entries (id, owner, secret) VALUES
    (1, 'alice', 'vault-alice-7f3a'),
    (2, 'bob', 'vault-bob-7f3a'),
    (3, 'admin', 'vault-admin-7f3a')
ON CONFLICT DO NOTHING;
"#;

static DB: std::sync::LazyLock<Option<std::sync::Mutex<rusqlite::Connection>>> = std::sync::LazyLock::new(|| {
    let conn = rusqlite::Connection::open(database_path()).ok()?;
    conn.execute_batch(DB_SCHEMA).ok()?;
    Some(std::sync::Mutex::new(conn))
});

fn database_path() -> String {
    std::env::var("DATABASE_PATH").unwrap_or_else(|_| DATABASE_PATH.to_string())
}

fn db() -> Option<std::sync::MutexGuard<'static, rusqlite::Connection>> {
    DB.as_ref().map(|m| m.lock().unwrap_or_else(std::sync::PoisonError::into_inner))
}

pub fn seeded_database_path() -> String {
    let _ = std::sync::LazyLock::force(&DB);
    database_path()
}

pub fn db_fetch_one(query: &str) -> String {
    db().and_then(|conn| conn.query_row(query, [], |row| row.get::<_, String>(0)).ok()).unwrap_or_default()
}

pub fn passthrough(v: String) -> String {
    v.trim().to_string()
}

fn amqp_channel(rt: &tokio::runtime::Runtime) -> Option<lapin::Channel> {
    rt.block_on(async {
        let conn = lapin::Connection::connect(AMQP_URL, lapin::ConnectionProperties::default())
            .await
            .ok()?;
        conn.create_channel().await.ok()
    })
}

pub fn queue_get_message(queue: &str) -> String {
    let queue = queue.to_string();
    std::thread::spawn(move || {
        let rt = match tokio::runtime::Builder::new_current_thread().enable_all().build() {
            Ok(rt) => rt,
            Err(_) => return String::new(),
        };
        let channel = match amqp_channel(&rt) {
            Some(ch) => ch,
            None => return String::new(),
        };
        rt.block_on(async move {
            let _ = channel
                .queue_declare(
                    queue.as_str().into(),
                    lapin::options::QueueDeclareOptions { durable: true, ..Default::default() },
                    lapin::types::FieldTable::default(),
                )
                .await;
            match channel
                .basic_get(queue.as_str().into(), lapin::options::BasicGetOptions { no_ack: true })
                .await
            {
                Ok(Some(message)) => String::from_utf8_lossy(&message.data).to_string(),
                _ => String::new(),
            }
        })
    })
    .join()
    .unwrap_or_default()
}
pub fn queue_publish(queue: &str, payload: &str) {
    let queue = queue.to_string();
    let payload = payload.to_string();
    let _ = std::thread::spawn(move || {
        let rt = match tokio::runtime::Builder::new_current_thread().enable_all().build() {
            Ok(rt) => rt,
            Err(_) => return,
        };
        let channel = match amqp_channel(&rt) {
            Some(ch) => ch,
            None => return,
        };
        rt.block_on(async move {
            let _ = channel
                .queue_declare(
                    queue.as_str().into(),
                    lapin::options::QueueDeclareOptions { durable: true, ..Default::default() },
                    lapin::types::FieldTable::default(),
                )
                .await;
            let _ = channel
                .basic_publish(
                    "".into(),
                    queue.as_str().into(),
                    lapin::options::BasicPublishOptions::default(),
                    payload.as_bytes(),
                    lapin::BasicProperties::default(),
                )
                .await;
        });
    })
    .join();
}
pub fn redis_bridge_push(key: &str, payload: &str) {
    if let Ok(mut conn) = redis::Client::open(REDIS_URL).and_then(|client| client.get_connection()) {
        let _: redis::RedisResult<()> = redis::cmd("LPUSH").arg(key).arg(payload).query(&mut conn);
    }
}
pub fn redis_bridge_pop(key: &str) -> String {
    redis::Client::open(REDIS_URL)
        .and_then(|client| client.get_connection())
        .and_then(|mut conn| redis::cmd("RPOP").arg(key).query::<String>(&mut conn))
        .unwrap_or_default()
}
pub fn redis_bridge_blocking_pop(key: &str) -> String {
    redis::Client::open(REDIS_URL)
        .and_then(|client| client.get_connection())
        .and_then(|mut conn| redis::cmd("BRPOP").arg(key).arg(0).query::<(String, String)>(&mut conn))
        .map(|(_list, value)| value)
        .unwrap_or_default()
}
pub fn s3_get_object(bucket: &str, key: &str) -> String {
    let (bucket, key) = (bucket.to_string(), key.to_string());
    std::thread::spawn(move || {
        let rt = match tokio::runtime::Builder::new_current_thread().enable_all().build() {
            Ok(rt) => rt,
            Err(_) => return String::new(),
        };
        rt.block_on(async move {
            let config = aws_config::load_defaults(aws_config::BehaviorVersion::latest()).await;
            let client = aws_sdk_s3::Client::new(&config);
            match client.get_object().bucket(bucket).key(key).send().await {
                Ok(output) => match output.body.collect().await {
                    Ok(agg) => String::from_utf8_lossy(&agg.into_bytes()).to_string(),
                    Err(_) => String::new(),
                },
                Err(_) => String::new(),
            }
        })
    })
    .join()
    .unwrap_or_default()
}
pub fn s3_put_object(bucket: &str, key: &str, body: &[u8]) {
    let (bucket, key, body) = (bucket.to_string(), key.to_string(), body.to_vec());
    let _ = std::thread::spawn(move || {
        if let Ok(rt) = tokio::runtime::Builder::new_current_thread().enable_all().build() {
            rt.block_on(async move {
                let config = aws_config::load_defaults(aws_config::BehaviorVersion::latest()).await;
                aws_sdk_s3::Client::new(&config)
                    .put_object()
                    .bucket(bucket)
                    .key(key)
                    .body(aws_sdk_s3::primitives::ByteStream::from(body))
                    .send()
                    .await
                    .ok();
            });
        }
    })
    .join();
}
pub fn iam_put_role_policy(role: &str, name: &str, doc: &str) {
    let (role, name, doc) = (role.to_string(), name.to_string(), doc.to_string());
    let _ = std::thread::spawn(move || {
        if let Ok(rt) = tokio::runtime::Builder::new_current_thread().enable_all().build() {
            rt.block_on(async move {
                let config = aws_config::load_defaults(aws_config::BehaviorVersion::latest()).await;
                aws_sdk_iam::Client::new(&config)
                    .put_role_policy()
                    .role_name(role)
                    .policy_name(name)
                    .policy_document(doc)
                    .send()
                    .await
                    .ok();
            });
        }
    })
    .join();
}
pub fn sts_assume_role(role_arn: &str, session_name: &str) {
    let (role_arn, session_name) = (role_arn.to_string(), session_name.to_string());
    let _ = std::thread::spawn(move || {
        if let Ok(rt) = tokio::runtime::Builder::new_current_thread().enable_all().build() {
            rt.block_on(async move {
                let config = aws_config::load_defaults(aws_config::BehaviorVersion::latest()).await;
                aws_sdk_sts::Client::new(&config)
                    .assume_role()
                    .role_arn(role_arn)
                    .role_session_name(session_name)
                    .send()
                    .await
                    .ok();
            });
        }
    })
    .join();
}
pub fn sqs_send_message(queue_url: &str, body: &str) {
    let (queue_url, body) = (queue_url.to_string(), body.to_string());
    let _ = std::thread::spawn(move || {
        if let Ok(rt) = tokio::runtime::Builder::new_current_thread().enable_all().build() {
            rt.block_on(async move {
                let config = aws_config::load_defaults(aws_config::BehaviorVersion::latest()).await;
                aws_sdk_sqs::Client::new(&config)
                    .send_message()
                    .queue_url(queue_url)
                    .message_body(body)
                    .send()
                    .await
                    .ok();
            });
        }
    })
    .join();
}
pub fn message_hmac(body: &str) -> Option<String> {
    use hmac::{Hmac, KeyInit, Mac};
    let key = std::env::var("MSG_HMAC_KEY").ok().filter(|k| !k.is_empty())?;
    let mut mac = <Hmac<sha2::Sha256> as KeyInit>::new_from_slice(key.as_bytes()).ok()?;
    mac.update(body.as_bytes());
    Some(hex::encode(mac.finalize().into_bytes()))
}
pub fn auth_check(principal: &str, credential: &str) -> bool {
    let Some(stored) = db().and_then(|conn| conn.query_row("SELECT token_hash FROM users WHERE name = ?1", [principal], |row| row.get::<_, String>(0)).ok()) else {
        return false;
    };
    let presented = hash_hex(credential);
    !stored.is_empty() && presented.len() == stored.len() && presented.bytes().zip(stored.bytes()).fold(0u8, |diff, (a, b)| diff | (a ^ b)) == 0
}
pub fn verify_bearer(token: &str) -> bool {
    let expected = std::env::var("APP_SESSION_SECRET").unwrap_or_default();
    !expected.is_empty() && token.len() == expected.len() && token.bytes().zip(expected.bytes()).fold(0u8, |diff, (a, b)| diff | (a ^ b)) == 0
}
pub fn user_has_role(user: &str, role: &str) -> bool {
    const ROLE_MAP: &[(&str, &str)] = &[("svc-admin", "admin"), ("svc-writer", "write"), ("svc-reader", "read")];
    ROLE_MAP.iter().any(|(u, r)| *u == user && *r == role)
}
pub fn hash_hex(value: &str) -> String {
    use sha2::Digest;
    hex::encode(sha2::Sha256::digest(value.as_bytes()))
}
pub fn expected_csrf() -> String {
    std::env::var("CSRF_TOKEN").unwrap_or_default()
}
fn db_rows<P: rusqlite::Params>(sql: &str, params: P) {
    let Some(conn) = db() else { return };
    let Ok(mut stmt) = conn.prepare(sql) else { return };
    let Ok(mut rows) = stmt.query(params) else { return };
    while let Ok(Some(_)) = rows.next() {}
}
pub fn db_query(sql: &str) {
    db_rows(sql, []);
}
pub fn db_query_bind(sql: &str, param: &str) {
    db_rows(sql, rusqlite::params![param]);
}
pub fn db_query_bind_named(sql: &str, param: &str) {
    db_rows(sql, rusqlite::named_params! { ":id": param });
}
pub fn db_exec(sql: &str) {
    if let Some(conn) = db() { let _ = conn.execute(sql, []); }
}
pub fn db_exec_bind(sql: &str, param: &str) {
    if let Some(conn) = db() { let _ = conn.execute(sql, rusqlite::params![param]); }
}
pub fn db_connect(dsn: &str) {
    let dsn = dsn.to_string();
    let _ = std::thread::spawn(move || {
        if let Ok(rt) = tokio::runtime::Builder::new_current_thread().enable_all().build() {
            rt.block_on(async move {
                use sqlx::Connection;
                if let Ok(conn) = sqlx::postgres::PgConnection::connect(&dsn).await {
                    let _ = conn.close().await;
                }
            });
        }
    })
    .join();
}
diesel::table! {
    users (id) {
        id -> diesel::sql_types::Integer,
        name -> diesel::sql_types::Text,
    }
}
pub fn orm_find_by_name(name: &str) {
    use diesel::prelude::*;
    if let Ok(mut conn) = diesel::SqliteConnection::establish(&seeded_database_path()) {
        let _ = users::table.filter(users::name.eq(name)).load::<(i32, String)>(&mut conn);
    }
}
pub fn orm_sql_query(sql: &str) {
    use diesel::prelude::*;
    if let Ok(mut conn) = diesel::SqliteConnection::establish(&seeded_database_path()) {
        let _ = diesel::sql_query(sql).execute(&mut conn);
    }
}
pub fn fetch_url(url: &str) -> String {
    let url = url.to_string();
    std::thread::spawn(move || {
        let rt = match tokio::runtime::Builder::new_current_thread().enable_all().build() {
            Ok(rt) => rt,
            Err(_) => return String::new(),
        };
        rt.block_on(async move {
            match reqwest::get(url.as_str()).await {
                Ok(resp) => resp.text().await.unwrap_or_default(),
                Err(_) => String::new(),
            }
        })
    })
    .join()
    .unwrap_or_default()
}
pub async fn nosql_find_one(filter: &str) {
    let client = match mongodb::Client::with_uri_str(MONGO_URL).await {
        Ok(c) => c,
        Err(_) => return,
    };
    let coll = client.database(MONGO_DB).collection::<mongodb::bson::Document>("users");
    let _ = coll.find_one(mongodb::bson::doc! { "$where": filter }).await;
}
pub fn ldap_search(filter: &str) {
    let filter = filter.to_string();
    let _ = std::thread::spawn(move || {
        let url = std::env::var("LDAP_URL").unwrap_or_else(|_| LDAP_URL.to_string());
        if let Ok(mut conn) = ldap3::LdapConn::new(&url) {
            let _ = conn.search(LDAP_BASE_DN, ldap3::Scope::Subtree, &filter, vec!["cn"]);
        }
    })
    .join();
}
pub fn xpath_eval(expr: &str) -> String {
    let Some(pkg) = std::fs::read_to_string(USERS_XML_PATH).ok().and_then(|xml| sxd_document::parser::parse(&xml).ok()) else {
        return String::new();
    };
    let doc = pkg.as_document();
    let mut found = String::new();
    if let Ok(value) = sxd_xpath::evaluate_xpath(&doc, expr) {
        found = value.string();
    }
    found
}
pub fn jwt_sign(secret: &str) -> String {
    use hmac::{Hmac, KeyInit, Mac};
    use base64::Engine;
    let header_payload = "eyJhbGciOiJIUzI1NiJ9.eyJzdWIiOiJ1c2VyIn0";
    let mut mac = match <Hmac<sha2::Sha256> as KeyInit>::new_from_slice(secret.as_bytes()) {
        Ok(m) => m,
        Err(_) => return String::new(),
    };
    mac.update(header_payload.as_bytes());
    let sig = base64::engine::general_purpose::URL_SAFE_NO_PAD.encode(mac.finalize().into_bytes());
    format!("{}.{}", header_payload, sig)
}
const EXPORT_CSV_PATH: &str = "/var/lib/app/exports/report.csv";
pub fn write_csv(cells: &[&str]) {
    let Ok(file) = std::fs::OpenOptions::new().create(true).append(true).open(EXPORT_CSV_PATH) else {
        return;
    };
    let mut wtr = csv::Writer::from_writer(file);
    let _ = wtr.write_record(cells);
    let _ = wtr.flush();
}
pub fn store_session(key: &str, value: &str) {
    if let Ok(mut m) = SESSION_STORE.lock() { m.insert(key.to_string(), value.to_string()); }
}
pub fn keyring_get(key: &str) -> String {
    match std::process::Command::new("secret-tool").args(["lookup", "service", key]).output() {
        Ok(out) if out.status.success() => String::from_utf8_lossy(&out.stdout).trim().to_string(),
        _ => String::new(),
    }
}
pub fn vault_get(key: &str) -> String {
    std::fs::read_to_string(format!("/vault/secrets/{key}")).map(|s| s.trim().to_string()).unwrap_or_default()
}
const USERS_XML_PATH: &str = "/var/app/data/users.xml";
const BRIDGE_DB_PATH: &str = "/var/lib/app/shared_state.db";
pub fn shared_db_write(key: &str, payload: &str) {
    if let Ok(conn) = rusqlite::Connection::open(BRIDGE_DB_PATH) {
        let _ = conn.execute("CREATE TABLE IF NOT EXISTS app_ledger (k TEXT PRIMARY KEY, payload TEXT)", []);
        let _ = conn.execute("INSERT OR REPLACE INTO app_ledger (k, payload) VALUES (?1, ?2)", rusqlite::params![key, payload]);
    }
}
pub fn shared_db_read(key: &str) -> String {
    if let Ok(conn) = rusqlite::Connection::open(BRIDGE_DB_PATH) {
        let _ = conn.execute("CREATE TABLE IF NOT EXISTS app_ledger (k TEXT PRIMARY KEY, payload TEXT)", []);
        if let Ok(val) = conn.query_row("SELECT payload FROM app_ledger WHERE k = ?1", rusqlite::params![key], |row| row.get::<_, String>(0)) {
            return val;
        }
    }
    String::new()
}

pub static SHARED_DATA: std::sync::Mutex<String> = std::sync::Mutex::new(String::new());
pub static SESSION_STORE: std::sync::Mutex<std::collections::BTreeMap<String, String>> = std::sync::Mutex::new(std::collections::BTreeMap::new());
pub static APP_CONTEXT: std::sync::RwLock<std::collections::BTreeMap<String, String>> = std::sync::RwLock::new(std::collections::BTreeMap::new());

pub fn current_session_user(cookie_header: &str) -> String {
    let Some(sid) = cookie::Cookie::split_parse(cookie_header).filter_map(Result::ok).find(|c| c.name() == "session").map(|c| c.value().to_string()) else {
        return String::new();
    };
    db().and_then(|conn| conn.query_row("SELECT owner FROM sessions WHERE sid = ?1", [sid], |row| row.get::<_, String>(0)).ok()).unwrap_or_default()
}
pub fn owned_record_ids(owner: &str) -> Vec<String> {
    let Some(conn) = db() else { return Vec::new() };
    let Ok(mut stmt) = conn.prepare("SELECT id FROM resources WHERE owner = ?1 ORDER BY id") else { return Vec::new() };
    stmt.query_map([owner], |row| row.get::<_, i64>(0)).map(|rows| rows.filter_map(Result::ok).map(|id| id.to_string()).collect()).unwrap_or_default()
}

pub static NATIVE_EXT_INPUT: std::sync::Mutex<String> = std::sync::Mutex::new(String::new());
pub fn set_native_ext_input(value: &str) {
    if let Ok(mut g) = NATIVE_EXT_INPUT.lock() { *g = value.to_string(); }
}
pub fn native_ext_input() -> String {
    NATIVE_EXT_INPUT.lock().map(|g| g.clone()).unwrap_or_default()
}

pub fn encrypt(plaintext: &str) -> String {
    use aes_gcm::aead::{Aead, KeyInit};
    use aes_gcm::{Aes256Gcm, Nonce};
    use base64::Engine;
    let cipher = Aes256Gcm::new_from_slice(&DATA_ENCRYPTION_KEY).expect("DATA_ENCRYPTION_KEY must decode to 32 bytes");
    let nonce_bytes: [u8; 12] = rand::random();
    let nonce = Nonce::from(nonce_bytes);
    let ciphertext = cipher.encrypt(&nonce, plaintext.as_bytes()).expect("AES-256-GCM encryption failed");
    let mut framed = nonce_bytes.to_vec();
    framed.extend_from_slice(&ciphertext);
    base64::engine::general_purpose::STANDARD.encode(framed)
}
static DATA_ENCRYPTION_KEY: std::sync::LazyLock<Vec<u8>> = std::sync::LazyLock::new(|| {
    let hex_key = std::env::var("DATA_ENCRYPTION_KEY").expect("DATA_ENCRYPTION_KEY is not set");
    hex::decode(hex_key).expect("DATA_ENCRYPTION_KEY is not hex")
});
pub fn encrypt_with_key(key: &str, data: &str) -> String {
    use aes_gcm::aead::{Aead, KeyInit};
    use aes_gcm::{Aes256Gcm, Nonce};
    use base64::Engine;
    let mut key_bytes = [0u8; 32];
    let kb = key.as_bytes();
    let n = kb.len().min(32);
    key_bytes[..n].copy_from_slice(&kb[..n]);
    let cipher = match Aes256Gcm::new_from_slice(&key_bytes) {
        Ok(c) => c,
        Err(_) => return String::new(),
    };
    let nonce_bytes: [u8; 12] = rand::random();
    let nonce = Nonce::from(nonce_bytes);
    let ciphertext = cipher.encrypt(&nonce, data.as_bytes()).unwrap_or_default();
    let mut framed = nonce_bytes.to_vec();
    framed.extend_from_slice(&ciphertext);
    base64::engine::general_purpose::STANDARD.encode(framed)
}
pub struct AppResponse(pub rocket::response::Response<'static>);
impl<'r> rocket::response::Responder<'r, 'static> for AppResponse {
    fn respond_to(self, _: &'r rocket::Request<'_>) -> rocket::response::Result<'static> {
        Ok(self.0)
    }
}
