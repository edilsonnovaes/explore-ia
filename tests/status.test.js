import { describe, expect, it } from "vitest";
import {
  createStatusResponse,
  createUnavailableStatusResponse,
} from "../lib/status.js";

describe("respostas do status", () => {
  it("retorna o status do banco e as métricas de conexão", async () => {
    const lastUpdated = new Date("2026-12-17T13:00:00.000Z");
    const response = createStatusResponse({
      last_updated: lastUpdated,
      open_connections: 3,
      max_connections: 100,
      postgres_version: "17.2",
    });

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

  it("retorna métricas indisponíveis quando a conexão falha", async () => {
    const response = createUnavailableStatusResponse();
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
});
