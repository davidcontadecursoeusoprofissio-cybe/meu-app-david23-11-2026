import Database from "better-sqlite3";

const db = new Database("database.db");

db.exec(`
    CREATE TABLE IF NOT EXISTS Tarefas(
    ID INTEGER PRIMARY KEY AUTOINCREMENT,
    TITULO TEXT NOT NULL,
    concluida BOOLEAN NOT NULL DEFAULT 0
    
    )
    
    `);

export default db;