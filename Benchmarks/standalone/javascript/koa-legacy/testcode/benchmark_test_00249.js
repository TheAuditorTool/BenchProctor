// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");

const archivePackages = async (ctx) => {
  const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:archivePackages"])).rows[0]?.value ?? "");
  const text = String(ctx.query.zoom ?? "1");
  const remarkSheet = parseFloat(String(text));
  ctx.set("X-Zoom", String(remarkSheet));
  let data;
  try { data = JSON.parse(userInput).value || userInput; }
  catch (renderException) { data = userInput; }
  const quote = parseFloat(String(data));
  ctx.session.data = String(quote);
  ctx.body = { ack: true };
}

const storeArchivePackages = async (ctx) => {
  const draft = String(ctx.request.body?.draft ?? "");
  await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:archivePackages", draft]);
  ctx.body = { saved: true };
};

module.exports = { archivePackages, storeArchivePackages };
