import { Database } from "bun:sqlite";
import { hashAppName, sanitizeIdentifier } from "./utils";
import { existsSync, mkdirSync } from "fs";
import { join } from "path";

const DB_DIR = join(process.cwd(), "db");

// Ensure DB directory exists
if (!existsSync(DB_DIR)) {
    mkdirSync(DB_DIR);
}

// Map to cache database connections
const dbCache = new Map<string, Database>();

export function getDatabase(appName: string): Database {
    const hashed = hashAppName(appName);
    if (dbCache.has(hashed)) {
        return dbCache.get(hashed)!;
    }

    const dbPath = join(DB_DIR, `${hashed}.sqlite`);
    const db = new Database(dbPath);
    dbCache.set(hashed, db);
    return db;
}

export function ensureTable(db: Database, tableName: string, data: Record<string, any>, pk?: string) {
    const sanitizedTable = sanitizeIdentifier(tableName);
    
    // Check if table exists
    const tableExists = db.prepare("SELECT name FROM sqlite_master WHERE type='table' AND name=?").get(sanitizedTable);
    
    if (!tableExists) {
        let columns: string[] = [];
        const sanitizedPk = pk ? sanitizeIdentifier(pk) : null;

        // Map keys to column definitions
        columns = Object.keys(data).map(key => {
            const name = sanitizeIdentifier(key);
            if (name === "id") return ""; // Skip id for now, we'll handle it specially
            
            // If this is the custom pk, make it unique
            if (name === sanitizedPk) {
                return `${name} TEXT UNIQUE`;
            }
            return `${name} TEXT`;
        }).filter(c => c !== ""); // Remove empty id placeholder

        // Always prepend id primary key
        if (data.id) {
            columns.unshift("id TEXT PRIMARY KEY");
        } else {
            columns.unshift("id INTEGER PRIMARY KEY AUTOINCREMENT");
        }
        
        const query = `CREATE TABLE ${sanitizedTable} (${columns.join(", ")})`;
        db.run(query);
    }
}

export function getColumns(db: Database, tableName: string): string[] {
    const sanitizedTable = sanitizeIdentifier(tableName);
    const info = db.query(`PRAGMA table_info(${sanitizedTable})`).all() as any[];
    return info.map(col => col.name);
}

export interface QueryOptions {
    limit?: number;
    offset?: number;
    search?: string;
    filter?: string; // Format: col:val
}

export function getAll(db: Database, tableName: string, options: QueryOptions) {
    const sanitizedTable = sanitizeIdentifier(tableName);
    const columns = getColumns(db, tableName);
    
    let query = `SELECT * FROM ${sanitizedTable}`;
    const params: any[] = [];
    const conditions: string[] = [];

    // Filter
    if (options.filter) {
        const parts = options.filter.split(":");
        if (parts.length === 2) {
            const col = parts[0] as string;
            const val = parts[1] as string;
            if (columns.includes(col)) {
                conditions.push(`${sanitizeIdentifier(col)} = ?`);
                params.push(val.toLowerCase());
            }
        }
    }

    // Search (across all columns)
    if (options.search) {
        const searchConditions = columns.map(col => `${col} LIKE ?`).join(" OR ");
        conditions.push(`(${searchConditions})`);
        // Add param for each column
        columns.forEach(() => params.push(`%${options.search!.toLowerCase()}%`));
    }

    if (conditions.length > 0) {
        query += ` WHERE ${conditions.join(" AND ")}`;
    }

    // Pagination
    query += ` LIMIT ? OFFSET ?`;
    params.push(options.limit || 10, options.offset || 0);

    return db.prepare(query).all(...params);
}

export function insertItem(db: Database, tableName: string, data: Record<string, any>, pk?: string) {
    const sanitizedTable = sanitizeIdentifier(tableName);
    ensureTable(db, sanitizedTable, data, pk);
    
    const keys = Object.keys(data).map(sanitizeIdentifier);
    const placeholders = keys.map(() => "?").join(", ");
    const values = keys.map(k => typeof data[k] === 'string' ? data[k].toLowerCase() : data[k]);
    
    const query = `INSERT INTO ${sanitizedTable} (${keys.join(", ")}) VALUES (${placeholders})`;
    return db.prepare(query).run(...values);
}

export function updateItem(db: Database, tableName: string, id: string | number, data: Record<string, any>) {
    const sanitizedTable = sanitizeIdentifier(tableName);
    const keys = Object.keys(data).map(sanitizeIdentifier);
    const setClause = keys.map(k => `${k} = ?`).join(", ");
    const values = keys.map(k => typeof data[k] === 'string' ? data[k].toLowerCase() : data[k]);
    values.push(id);
    
    const query = `UPDATE ${sanitizedTable} SET ${setClause} WHERE id = ?`;
    return db.prepare(query).run(...values);
}

export function deleteItem(db: Database, tableName: string, id: string | number) {
    const sanitizedTable = sanitizeIdentifier(tableName);
    const query = `DELETE FROM ${sanitizedTable} WHERE id = ?`;
    return db.prepare(query).run(id);
}

export function deleteAll(db: Database, tableName: string) {
    const sanitizedTable = sanitizeIdentifier(tableName);
    const query = `DELETE FROM ${sanitizedTable}`;
    return db.prepare(query).run();
}

export function dropTable(db: Database, tableName: string) {
    const sanitizedTable = sanitizeIdentifier(tableName);
    const query = `DROP TABLE ${sanitizedTable}`;
    return db.prepare(query).run();
}

export function getSchema(db: Database) {
    const tables = db.query("SELECT name FROM sqlite_master WHERE type='table' AND name != 'sqlite_sequence'").all() as any[];
    const result: Record<string, string[]> = {};
    
    for (const t of tables) {
        result[t.name] = getColumns(db, t.name);
    }
    
    return result;
}
