// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");

const duplicateSubscriptions = async (ctx) => {
  const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:duplicateSubscriptions"])).rows[0]?.value ?? "");
  const parts = [];
  for (const token of String(userInput).split(',')) { if (token !== '') { parts.push(token); } }
  const data = parts.join(',');
  ctx.respond = false;
  return ctx.res.writeHead(303, { Location: String(data) }).end();
}

const storeDuplicateSubscriptions = async (ctx) => {
  const draft = String(ctx.request.body?.draft ?? "");
  await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:duplicateSubscriptions", draft]);
  ctx.body = { saved: true };
};

module.exports = duplicateSubscriptions;
module.exports.storeDuplicateSubscriptions = storeDuplicateSubscriptions;
