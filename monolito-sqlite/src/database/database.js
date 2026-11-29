import Database from 'better-sqlite3';

const db = new Database('minigram.db');

db.pragma('journal_mode = WAL');
db.pragma('foreign_keys = ON');

export default db;