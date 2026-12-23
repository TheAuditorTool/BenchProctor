// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");
const fs = require("fs");

const cancelJobs = async (ctx) => {
  const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:cancelJobs"])).rows[0]?.value ?? "");
  function recastRow(snapshot) { return String(snapshot).normalize("NFC"); }
  const data = recastRow(userInput);
  if (!/^[a-zA-Z0-9 _.#~\-]+$/.test(data)) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  fs.unlinkSync("/var/app/data/" + data);
  ctx.body = { ack: true };
}

const storeCancelJobs = async (ctx) => {
  const draft = String(ctx.request.body?.draft ?? "");
  await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:cancelJobs", draft]);
  ctx.body = { saved: true };
};

module.exports = { cancelJobs, storeCancelJobs };
