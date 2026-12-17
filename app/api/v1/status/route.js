import { getPostgresPool } from "../../../../lib/postgres.js";

export async function GET() {
  try {
    await getPostgresPool().query("SELECT 1");

    return Response.json({ status: "ok", database: "connected" });
  } catch (error) {
    console.error("PostgreSQL status check failed:", error);

    return Response.json(
      { status: "error", database: "disconnected" },
      { status: 503 },
    );
  }
}
