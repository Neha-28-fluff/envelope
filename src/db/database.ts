import * as SQLite from 'expo-sqlite';

let db : SQLite.SQLiteDatabase | null = null;

export function initDatabase() {
    if (db !== null) {
        return db;
    }
    const conn = SQLite.openDatabaseSync('envelope.db');
    conn.execSync('PRAGMA foreign_keys = ON;');
    db = conn;
    return db;
}
