import { getPostgresPool } from "../../../../lib/postgres.js";
import {
  createStatusResponse,
  createUnavailableStatusResponse,
} from "../../../../lib/status.js";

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
    return createStatusResponse(rows[0]);
  } catch (error) {
    console.error("PostgreSQL status check failed:", error);
    return createUnavailableStatusResponse();
  }
}
