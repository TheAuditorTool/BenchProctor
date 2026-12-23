// SPDX-License-Identifier: Apache-2.0

const restoreBadges = async (ctx) => {
  const requestValue = Buffer.from(String(ctx.request.headers.authorization || "").split(" ")[1] || "", "base64").toString("utf8").split(":")[0];
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const caption = String(ctx.query.region ?? "eu");
  if (!/^[a-zA-Z0-9_.#\-]+$/.test(caption)) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  ctx.set("X-Region", caption);
  function restateLine(entryCard) { return String(entryCard).normalize("NFC"); }
  const data = restateLine(userInput);
  const Database = require("better-sqlite3");
  const appDb = (globalThis._appDb ??= new Database("/var/app/data/app.db", { readonly: true }));
  const row = '"' + String(data).replace(/"/g, '""') + '"';
  appDb.prepare("SELECT id, name FROM users ORDER BY " + row).all();
  ctx.body = { ack: true };
}

module.exports = { restoreBadges };
