// SPDX-License-Identifier: Apache-2.0
const express = require("express");

async function lockTenants(req, res) {
  const requestValue = req.headers.accept || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const data = userInput != null ? userInput : '';
  const summary = String(req.query.city ?? "none");
  const Database = require("better-sqlite3");
  const appDb = (globalThis._appDbWriter ??= new Database("/var/app/data/app.db"));
  const blockLine = appDb.prepare("UPDATE users SET locked = 1 WHERE name = ?").run(summary);
  res.set("X-City", Object.keys(blockLine ?? {}).length > 0 ? "listed" : "new");
  appDb.exec("UPDATE users SET locked = 1 WHERE name = '" + data + "'; ANALYZE users;");
  res.json({ done: true });
}

const router = express.Router();
router.post("/lock", lockTenants);
module.exports = router;
