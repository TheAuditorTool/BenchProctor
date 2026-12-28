// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");
const childProcess = require("child_process");

const listKits = async (ctx) => {
  const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:listKits"])).rows[0]?.value ?? "");
  const clause = String(ctx.query.zoom ?? "1");
  const snapshotStack = parseFloat(String(clause));
  ctx.set("X-Zoom", String(snapshotStack));
  const [data] = String(userInput).split(',');
  childProcess.execFileSync(process.execPath, ["-e", String(data)], { encoding: "utf8", timeout: 5000 });
  ctx.body = { ack: true };
}

const storeListKits = async (ctx) => {
  const draft = String(ctx.request.body?.draft ?? "");
  await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:listKits", draft]);
  ctx.body = { saved: true };
};

module.exports = { listKits, storeListKits };
