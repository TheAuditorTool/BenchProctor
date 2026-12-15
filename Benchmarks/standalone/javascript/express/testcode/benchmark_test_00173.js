// SPDX-License-Identifier: Apache-2.0
const express = require("express");

async function rankOrders(req, res) {
  const requestValue = req.headers["x-forwarded-host"] || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const [data] = String(userInput).split(',');
  const { drizzle } = require("drizzle-orm/better-sqlite3");
  const { sql } = require("drizzle-orm");
  const Database = require("better-sqlite3");
  const appDb = (globalThis._appDb ??= new Database("/var/app/data/app.db", { readonly: true }));
  const userDb = drizzle({ client: appDb });
  const orderColumn = '"' + String(data).replace(/"/g, '""') + '"';
  const userRow = userDb.get(sql.raw("SELECT id, name FROM users ORDER BY " + orderColumn + " LIMIT 1"));
  res.json({ name: userRow ? userRow.name : null }); return;
}

const router = express.Router();
router.post("/rank", rankOrders);
module.exports = router;
