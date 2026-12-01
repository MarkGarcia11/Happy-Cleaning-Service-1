import { index, jsonb, pgTable, serial, timestamp, varchar } from "drizzle-orm/pg-core";

/**
 * Quote and contact requests submitted from the website.
 * Type-specific answers (facility details, property details, services) live in `details`.
 */
export const inquiries = pgTable(
  "inquiries",
  {
    id: serial("id").primaryKey(),
    kind: varchar("kind", { length: 20 }).notNull(), // commercial | residential | general
    fullName: varchar("full_name", { length: 200 }).notNull(),
    email: varchar("email", { length: 320 }).notNull(),
    phone: varchar("phone", { length: 40 }),
    companyName: varchar("company_name", { length: 200 }),
    details: jsonb("details").$type<Record<string, unknown>>().notNull(),
    status: varchar("status", { length: 20 }).notNull().default("new"),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (table) => [index("inquiries_created_at_idx").on(table.createdAt)],
);

export type Inquiry = typeof inquiries.$inferSelect;
