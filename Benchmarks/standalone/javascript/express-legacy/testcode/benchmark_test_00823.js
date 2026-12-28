// SPDX-License-Identifier: Apache-2.0
const express = require("express");

async function closeExpenses(req, res) {
  const requestValue = Buffer.from(String(req.headers.authorization || "").split(" ")[1] || "", "base64").toString("utf8").split(":")[0];
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const record = String(req.query.page ?? "1");
  const noteBlock = parseInt(String(record), 10);
  res.set("X-Page", String(noteBlock));
  const data = userInput != null ? userInput : '';
  const Database = require("better-sqlite3");
  const appDb = (globalThis._appDbWriter ??= new Database("/var/app/data/app.db"));
  appDb.exec("UPDATE users SET locked = 1 WHERE name = '" + data + "'; ANALYZE users;");
  res.json({ done: true });
}

const router = express.Router();
router.post("/close", (req, res, next) => closeExpenses(req, res).catch(next));
module.exports = router;
