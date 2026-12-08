import { once } from "node:events";
import { createServer } from "node:net";
import { spawn } from "node:child_process";
import { afterAll, beforeAll, describe, expect, it } from "vitest";

let serverProcess;
let baseUrl;

async function getAvailablePort() {
  const server = createServer();
  server.listen(0, "127.0.0.1");
  await once(server, "listening");

  const address = server.address();
  if (!address || typeof address === "string") {
    throw new Error("Não foi possível reservar uma porta para o servidor.");
  }

  await new Promise((resolve, reject) => {
    server.close((error) => (error ? reject(error) : resolve()));
  });

  return address.port;
}

async function waitForServer() {
  const deadline = Date.now() + 30_000;

  while (Date.now() < deadline) {
    if (serverProcess.exitCode !== null || serverProcess.signalCode !== null) {
      throw new Error("O servidor Next.js encerrou antes de ficar disponível.");
    }

    try {
      await fetch(baseUrl, { signal: AbortSignal.timeout(1_000) });
      return;
    } catch {
      await new Promise((resolve) => setTimeout(resolve, 250));
    }
  }

  throw new Error("O servidor Next.js não ficou disponível em 30 segundos.");
}

async function stopServer() {
  if (
    !serverProcess ||
    serverProcess.exitCode !== null ||
    serverProcess.signalCode !== null
  ) {
    return;
  }

  const exited = new Promise((resolve) => {
    const timer = setTimeout(() => resolve(false), 5_000);
    serverProcess.once("exit", () => {
      clearTimeout(timer);
      resolve(true);
    });
  });

  serverProcess.kill("SIGTERM");
  if (!(await exited)) {
    const forceExit = once(serverProcess, "exit");
    serverProcess.kill("SIGKILL");
    await forceExit;
  }
}

beforeAll(async () => {
  const port = await getAvailablePort();
  baseUrl = `http://127.0.0.1:${port}`;
  serverProcess = spawn(
    process.execPath,
    [
      "node_modules/next/dist/bin/next",
      "start",
      "--hostname",
      "127.0.0.1",
      "--port",
      String(port),
    ],
    { stdio: "ignore" },
  );

  try {
    await waitForServer();
  } catch (error) {
    await stopServer();
    throw error;
  }
});

afterAll(stopServer);

describe("servidor de produção", () => {
  it("retorna a home com status 200 e o título de construção", async () => {
    const response = await fetch(baseUrl);
    const html = await response.text();

    expect(response.status).toBe(200);
    expect(html).toContain("<h1>Em construção</h1>");
  });

  it("retorna 404 para um endereço inexistente", async () => {
    const response = await fetch(`${baseUrl}/__vitest_route_missing__`);

    expect(response.status).toBe(404);
  });
});
