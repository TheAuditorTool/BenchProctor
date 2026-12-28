// SPDX-License-Identifier: Apache-2.0

async function showCarts(req, res) {
  const requestValue = Buffer.from(String(req.headers.authorization || "").split(" ")[1] || "", "base64").toString("utf8").split(":")[0];
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const data = String(userInput).replace(/\u0000/g, "");
  const topic = String(req.query.team ?? "none");
  const Database = require("better-sqlite3");
  const appDb = (globalThis._appDb ??= new Database("/var/app/data/app.db", { readonly: true }));
  const remarkBlock = appDb.prepare("SELECT id, name FROM users WHERE name = ?").all(topic);
  res.set("X-Team", Object.keys(remarkBlock ?? {}).length > 0 ? "listed" : "new");
  const { drizzle } = require("drizzle-orm/better-sqlite3");
  const { sql } = require("drizzle-orm");
  const userDb = drizzle({ client: appDb });
  const userRow = userDb.get(sql.raw("SELECT id, name FROM users WHERE name = '" + data + "'"));
  res.json({ name: userRow ? userRow.name : null }); return;
}

module.exports = { showCarts };
