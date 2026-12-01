import { drizzle, type NodePgDatabase } from "drizzle-orm/node-postgres";
import { Pool } from "pg";
import * as schema from "./schema";

export type Database = NodePgDatabase<typeof schema>;

type GlobalWithDb = typeof globalThis & {
  __happyCleaningPool?: Pool;
  __happyCleaningDb?: Database;
};

const globalForDb = globalThis as GlobalWithDb;

/** True when DATABASE_URL is configured. Safe to call at build time. */
export function isDatabaseConfigured(): boolean {
  return Boolean(process.env.DATABASE_URL);
}

/**
 * Lazily creates the connection pool. The app can build and render static pages
 * without a database; the connection is only opened when a query runs.
 */
export function getDb(): Database {
  if (globalForDb.__happyCleaningDb) return globalForDb.__happyCleaningDb;

  const connectionString = process.env.DATABASE_URL;
  if (!connectionString) {
    throw new Error("DATABASE_URL is not set. Copy .env.example to .env and add your PostgreSQL connection string.");
  }

  const pool = globalForDb.__happyCleaningPool ?? new Pool({ connectionString, max: 5 });
  globalForDb.__happyCleaningPool = pool;

  const database = drizzle(pool, { schema });
  globalForDb.__happyCleaningDb = database;
  return database;
}

/** Proxy that defers to getDb() so existing `import { db } from "@/db"` usage keeps working. */
export const db = new Proxy({} as Database, {
  get(_target, prop) {
    const instance = getDb();
    const value = Reflect.get(instance, prop, instance);
    return typeof value === "function" ? value.bind(instance) : value;
  },
});
