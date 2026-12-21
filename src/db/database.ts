import * as SQLite from 'expo-sqlite';
import { SCHEMA_SQL } from './schema';

let db : SQLite.SQLiteDatabase | null = null;

export function initDatabase() {
    if (db !== null) {
        return db;
    }
    const conn = SQLite.openDatabaseSync('envelope.db');
    conn.execSync('PRAGMA foreign_keys = ON;');
    conn.execSync(SCHEMA_SQL);
    // console.log('fk', conn.getAllSync('PRAGMA foreign_keys;'));
    // console.log('fks', conn.getAllSync('PRAGMA foreign_key_list(ledger);'));
    // console.log('tables', conn.getAllSync("SELECT name FROM sqlite_master WHERE type='table';"));
    db = conn;
    return db;
}



