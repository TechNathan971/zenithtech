import mysql from "mysql2/promise";

const globalForDb = globalThis as unknown as { zenithPool?: mysql.Pool };

export const dbConfigured = () =>
  Boolean(process.env.DB_USER && process.env.DB_PASSWORD && process.env.DB_NAME);

/** One shared connection pool, reused across hot reloads in development. */
export function getPool() {
  if (!globalForDb.zenithPool) {
    globalForDb.zenithPool = mysql.createPool({
      host: process.env.DB_HOST ?? "127.0.0.1",
      port: Number(process.env.DB_PORT ?? 3306),
      user: process.env.DB_USER,
      password: process.env.DB_PASSWORD,
      database: process.env.DB_NAME,
      waitForConnections: true,
      connectionLimit: 5,
      charset: "utf8mb4",
    });
  }
  return globalForDb.zenithPool;
}
