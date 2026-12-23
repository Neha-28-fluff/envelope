import {initDatabase} from './database';

export type Envelope = {
    id: number;
    name: string;
    is_archived: number
};
export function createEnvelope(name: string): number {
    const db = initDatabase();
    const result = db.runSync ('INSERT INTO envelopes (name) VALUES (?);', [name]);
    return result.lastInsertRowId;
}

export function listEnvelopes(): Envelope[] {
    const db = initDatabase();
    return db.getAllSync<Envelope>('SELECT id, name, is_archived FROM envelopes WHERE is_archived = 0 ORDER BY name;');
}

export function getBalance(envelopeId: number): number {
    const db = initDatabase();
    const row = db.getFirstSync<{balance: number}>('SELECT COALESCE(SUM(amount_paise), 0) AS balance FROM ledger WHERE envelope_id = ?;', [envelopeId]);
    return row?.balance ?? 0;
}