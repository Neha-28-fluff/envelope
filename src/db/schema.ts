export const SCHEMA_SQL = `
CREATE TABLE IF NOT EXISTS envelopes (
    id INTEGER PRIMARY KEY,
    name TEXT NOT NULL,
    is_archived INTEGER NOT NULL DEFAULT 0
);
CREATE TABLE IF NOT EXISTS ledger (
    id INTEGER PRIMARY KEY,
    envelope_id INTEGER NOT NULL REFERENCES envelopes(id) ON DELETE CASCADE,
    amount_paise INTEGER NOT NULL CHECK(amount_paise <> 0),
    kind TEXT NOT NULL CHECK (kind IN ('opening', 'topup', 'spend', 'withdrawal')),
    date TEXT NOT NULL,
    note TEXT
);`
