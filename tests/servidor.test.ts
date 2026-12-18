import { test } from "node:test";
import assert from "node:assert/strict";
import { criarServidor } from "../src/servidor.ts";

test("health, demo and POST /api/salsa", async () => {
  const server = criarServidor(0);
  await new Promise<void>((resolve) => server.listen(0, "127.0.0.1", resolve));
  const addr = server.address();
  const port = typeof addr === "object" && addr ? addr.port : 0;
  try {
    const health = await (await fetch("http://127.0.0.1:" + port + "/api/health")).json() as
      { ok: boolean; agente: string; porta: number };
    assert.deepEqual(health, { ok: true, agente: "ara1965", porta: port });
    const demo = await (await fetch("http://127.0.0.1:" + port + "/api/demo")).json() as
      Record<string, unknown>;
    assert.equal(demo.salsa, "salsa_verde");
    const res = await fetch("http://127.0.0.1:" + port + "/api/salsa", {
      method: "POST", headers: { "Content-Type": "application/json" },
      body: JSON.stringify({"salsa": "guacamole", "batch_g": 300, "heat": 2, "tacos": 8}),
    });
    const body = await res.json() as Record<string, unknown>;
    assert.equal(body.storage_days, 1);
  } finally {
    server.close();
  }
});
