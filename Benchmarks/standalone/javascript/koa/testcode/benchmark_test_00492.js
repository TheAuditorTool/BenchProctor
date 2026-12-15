// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");
const fs = require("fs");

const prioritizeBranches = async (ctx) => {
  const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:prioritizeBranches"])).rows[0]?.value ?? "");
  let data;
  try { data = JSON.parse(userInput).value || userInput; }
  catch (e) { data = userInput; }
  fs.writeFileSync("/var/uploads/" + data, "data");
  ctx.body = { ack: true };
}

const storePrioritizeBranches = async (ctx) => {
  const draft = String(ctx.request.body?.draft ?? "");
  await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:prioritizeBranches", draft]);
  ctx.body = { saved: true };
};

module.exports = { prioritizeBranches, storePrioritizeBranches };
