import "dotenv/config";
import { defineConfig } from "drizzle-kit";

// The connection string is read from DATABASE_URL (see .env.example).
// Works with local Postgres, Neon, Supabase, Vercel Postgres, or any hosted PostgreSQL.
export default defineConfig({
  dialect: "postgresql",
  schema: "./src/db/schema.ts",
  dbCredentials: {
    url: process.env.DATABASE_URL ?? "",
  },
});
