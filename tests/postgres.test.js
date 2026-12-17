import { describe, expect, it } from "vitest";
import { getPostgresConfig } from "../lib/postgres.js";

describe("configuração do PostgreSQL", () => {
  it("prioriza DATABASE_URL e habilita SSL", () => {
    const config = getPostgresConfig({
      DATABASE_URL: "postgresql://neon.example/db",
      PGHOST: "separate-host",
    });

    expect(config).toEqual({
      connectionString: "postgresql://neon.example/db",
      ssl: { rejectUnauthorized: true },
    });
  });

  it("usa credenciais PG separadas com SSL quando DATABASE_URL não existe", () => {
    const config = getPostgresConfig({
      PGHOST: "localhost",
      PGPORT: "5433",
      PGDATABASE: "app",
      PGUSER: "user",
      PGPASSWORD: "password",
    });

    expect(config).toEqual({
      host: "localhost",
      port: 5433,
      database: "app",
      user: "user",
      password: "password",
      ssl: { rejectUnauthorized: true },
    });
  });
});
