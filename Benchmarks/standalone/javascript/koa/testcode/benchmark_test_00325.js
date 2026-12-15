// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");
const childProcess = require("child_process");

const pinProducts = async (ctx) => {
  const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:pinProducts"])).rows[0]?.value ?? "");
  const data = userInput != null ? userInput : '';
  childProcess.spawnSync("sh", { input: "ls -l " + data, encoding: "utf8" });
  ctx.body = { ack: true };
}

const storePinProducts = async (ctx) => {
  const draft = String(ctx.request.body?.draft ?? "");
  await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:pinProducts", draft]);
  ctx.body = { saved: true };
};

module.exports = { pinProducts, storePinProducts };
