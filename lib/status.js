export function createStatusResponse(metrics) {
  return Response.json({
    status: "ok",
    database: "connected",
    lastUpdated: metrics.last_updated,
    openConnections: metrics.open_connections,
    maxConnections: metrics.max_connections,
    postgresVersion: metrics.postgres_version,
  });
}

export function createUnavailableStatusResponse() {
  return Response.json(
    {
      status: "error",
      database: "disconnected",
      lastUpdated: new Date().toISOString(),
      openConnections: null,
      maxConnections: null,
      postgresVersion: null,
    },
    { status: 503 },
  );
}
