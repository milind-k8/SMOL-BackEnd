import { Elysia, t } from "elysia";
import { cors } from "@elysiajs/cors";
import { rateLimit } from "elysia-rate-limit";
import { getDatabase, getAll, insertItem, updateItem, deleteItem, deleteAll, dropTable, getSchema } from "./db";
import { docsHTML } from "./docs";

const app = new Elysia()
    .use(cors())
    .use(rateLimit({
        duration: 60000,
        max: 100,
        errorResponse: "Too many requests. Please try again later."
    }))
    
    // Global Error Handler
    .onError(({ code, error, set }) => {
        const message = error instanceof Error ? error.message : String(error);

        if (code === "NOT_FOUND") {
            set.status = 404;
            return { success: false, error: "Route not found" };
        }
        
        // Handle SQLite errors that reach the top
        if (message.includes("no such table")) {
            set.status = 404;
            return { success: false, error: message };
        }

        console.error(`[Server Error]: ${message}`);
        set.status = 500;
        return { success: false, error: "Internal server error", details: message };
    })

    .get("/", () => ({ status: "online", message: "Dynamic SQLite API is running. Visit /docs for documentation." }))

    .get("/docs", ({ set }) => {
        set.headers["Content-Type"] = "text/html";
        return docsHTML;
    })

    .get("/:appName", ({ params }) => {
        try {
            const db = getDatabase(params.appName);
            return {
                appName: params.appName,
                schema: getSchema(db)
            };
        } catch (e: any) {
            return { success: false, error: e.message };
        }
    })

    .get("/:appName/:tableName", ({ params, query, set }) => {
        try {
            const db = getDatabase(params.appName);
            return getAll(db, params.tableName, {
                limit: query.limit ? parseInt(query.limit as string) : 10,
                offset: query.offset ? parseInt(query.offset as string) : 0,
                search: query.search as string,
                filter: query.filter as string
            });
        } catch (e: any) {
            if (e.message?.includes("no such table")) {
                set.status = 404;
            }
            return { success: false, error: e.message };
        }
    })

    .post("/:appName/:tableName", ({ params, body, query, set }) => {
        try {
            const db = getDatabase(params.appName);
            const result = insertItem(db, params.tableName, body as Record<string, any>, query.pk as string);
            set.status = 201; // Created
            return { success: true, lastInsertRowid: result.lastInsertRowid };
        } catch (e: any) {
            if (e.message?.includes("UNIQUE constraint failed")) {
                set.status = 409; // Conflict
                return { success: false, error: "Unique constraint violated: One of the fields must be unique." };
            }
            set.status = 400;
            return { success: false, error: e.message };
        }
    })

    .put("/:appName/:tableName/:id", ({ params, body, set }) => {
        try {
            const db = getDatabase(params.appName);
            const result = updateItem(db, params.tableName, params.id, body as Record<string, any>);
            if (result.changes === 0) {
                set.status = 404;
                return { success: false, error: "Record not found" };
            }
            return { success: true, changes: result.changes };
        } catch (e: any) {
            set.status = 400;
            return { success: false, error: e.message };
        }
    })

    .delete("/:appName/:tableName", ({ params, query, set }) => {
        try {
            const db = getDatabase(params.appName);
            if (query.drop === "true") {
                const result = dropTable(db, params.tableName);
                return { success: true, message: "Table dropped", result };
            } else {
                const result = deleteAll(db, params.tableName);
                return { success: true, message: "All entries deleted", result };
            }
        } catch (e: any) {
            if (e.message?.includes("no such table")) set.status = 404;
            return { success: false, error: e.message };
        }
    })

    .delete("/:appName/:tableName/:id", ({ params, set }) => {
        try {
            const db = getDatabase(params.appName);
            const result = deleteItem(db, params.tableName, params.id);
            if (result.changes === 0) {
                set.status = 404;
                return { success: false, error: "Record not found" };
            }
            return { success: true, changes: result.changes };
        } catch (e: any) {
            set.status = 400;
            return { success: false, error: e.message };
        }
    })

    .listen(8808);

console.log(`🚀 Server is running at http://localhost:8808`);
console.log(`📖 Documentation available at http://localhost:8808/docs`);