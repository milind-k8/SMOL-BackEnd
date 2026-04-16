// Bun has global Bun and crypto

/**
 * Hashing appName to keep it consistent and hashed as requested.
 */
export function hashAppName(appName: string): string {
    const hash = new Bun.CryptoHasher("sha256").update(appName).digest("hex");
    return hash;
}

/**
 * Validates and sanitizes identifiers (table names, column names)
 * to prevent SQL injection in dynamic parts of the query.
 */
export function sanitizeIdentifier(name: string): string {
    // Only allow alphanumeric and underscores
    if (!/^[a-zA-Z0-9_]+$/.test(name)) {
        throw new Error(`Invalid identifier: ${name}. Only alphanumeric and underscores are allowed.`);
    }
    return name;
}
