import { defineConfig } from "drizzle-kit";

// `drizzle-kit generate` only reads the schema and does not need a live
// connection, so DATABASE_URL is optional here. Commands that connect to the
// database (push, migrate) will still fail clearly if it is not set.
export default defineConfig({
  out: "./migrations",
  schema: "./shared/schema.ts",
  dialect: "postgresql",
  dbCredentials: {
    url: process.env.DATABASE_URL ?? "",
  },
});
