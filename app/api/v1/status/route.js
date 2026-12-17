import { getPostgresPool } from "../../../../lib/postgres.js";

export async function GET() {
  try {
    const { rows } = await getPostgresPool().query(`
      SELECT
        now() AS last_updated,
        (
          SELECT count(*)::int
          FROM pg_stat_activity
          WHERE datname = current_database()
        ) AS open_connections,
        current_setting('max_connections')::int AS max_connections,
        current_setting('server_version') AS postgres_version
    `);
    const metrics = rows[0];

    return Response.json({
      status: "ok",
      database: "connected",
      lastUpdated: metrics.last_updated,
      openConnections: metrics.open_connections,
      maxConnections: metrics.max_connections,
      postgresVersion: metrics.postgres_version,
    });
  } catch (error) {
    console.error("PostgreSQL status check failed:", error);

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
}
