// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");
const fs = require("fs");

const publishClinics = async (ctx) => {
  const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:publishClinics"])).rows[0]?.value ?? "");
  const tokens = String(userInput).split(',').filter((t) => t.length > 0);
  const data = tokens.join(' ');
  if (!/^(asc|desc|name|created)$/.test(String(data))) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  const processed = data;
  fs.renameSync("/var/app/uploads/incoming.part", "/var/app/data/" + processed);
  ctx.body = { ack: true };
}

const storePublishClinics = async (ctx) => {
  const draft = String(ctx.request.body?.draft ?? "");
  await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:publishClinics", draft]);
  ctx.body = { saved: true };
};

module.exports = { publishClinics, storePublishClinics };
