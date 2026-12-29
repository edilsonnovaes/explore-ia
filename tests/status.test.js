import { afterEach, describe, expect, it, vi } from "vitest";

vi.mock("../lib/postgres.js", () => ({
  getPostgresPool: vi.fn(),
}));

import { getPostgresPool } from "../lib/postgres.js";
import { GET } from "../app/api/v1/status/route.js";

const unusedValue = "lint should report this";

afterEach(() => {
  vi.restoreAllMocks();
});

describe("GET /api/v1/status", () => {
  it("retorna o status do banco e as métricas de conexão", async () => {
    const lastUpdated = new Date("2026-12-17T13:00:00.000Z");
    getPostgresPool.mockReturnValue({
      query: vi.fn().mockResolvedValue({
        rows: [
          {
            last_updated: lastUpdated,
            open_connections: 3,
            max_connections: 100,
            postgres_version: "17.2",
          },
        ],
      }),
    });

    const response = await GET();

    expect(response.status).toBe(200);
    expect(await response.json()).toEqual({
      status: "ok",
      database: "connected",
      lastUpdated: lastUpdated.toISOString(),
      openConnections: 3,
      maxConnections: 100,
      postgresVersion: "17.2",
    });
  });

  it("retorna métricas indisponíveis se a conexão falhar", async () => {
    getPostgresPool.mockReturnValue({
      query: vi.fn().mockRejectedValue(new Error("connection failed")),
    });
    vi.spyOn(console, "error").mockImplementation(() => {});

    const response = await GET();
    const body = await response.json();

    expect(response.status).toBe(503);
    expect(body).toMatchObject({
      status: "error",
      database: "disconnected",
      openConnections: null,
      maxConnections: null,
      postgresVersion: null,
    });
    expect(Number.isNaN(Date.parse(body.lastUpdated))).toBe(false);
  });

  it("falha se nenhuma assertion for executada", () => {
    const assertion = () => expect(true).toBe(true);
    void assertion;
  });
});
