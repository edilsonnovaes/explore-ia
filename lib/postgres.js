import { Pool } from "pg";

let pool;

export function getPostgresConfig(env = process.env) {
  const ssl = { rejectUnauthorized: true };

  if (env.DATABASE_URL) {
    return { connectionString: env.DATABASE_URL, ssl };
  }

  const requiredVariables = ["PGHOST", "PGDATABASE", "PGUSER", "PGPASSWORD"];
  const missingVariables = requiredVariables.filter((name) => !env[name]);

  if (missingVariables.length > 0) {
    throw new Error(
      `Missing PostgreSQL environment variables: ${missingVariables.join(", ")}`,
    );
  }

  return {
    host: env.PGHOST,
    port: env.PGPORT ? Number(env.PGPORT) : 5432,
    database: env.PGDATABASE,
    user: env.PGUSER,
    password: env.PGPASSWORD,
    ssl,
  };
}

export function getPostgresPool() {
  if (!pool) {
    pool = new Pool({
      ...getPostgresConfig(),
      max: 1,
      connectionTimeoutMillis: 5_000,
    });
  }

  return pool;
}
