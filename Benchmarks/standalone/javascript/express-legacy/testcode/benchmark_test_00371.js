// SPDX-License-Identifier: Apache-2.0
const express = require("express");

async function activateRewards(req, res) {
  const requestValue = req.headers.accept || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const cell = String(req.query.theme ?? "light");
  if (!/^[a-zA-Z0-9_.#\-]+$/.test(cell)) { res.status(400).json({error:"invalid"}); return; }
  res.set("X-Theme", cell);
  const [data] = String(userInput).split(',');
  const Database = require("better-sqlite3");
  const appDb = (globalThis._appDbWriter ??= new Database("/var/app/data/app.db"));
  appDb.prepare("UPDATE users SET locked = 1 WHERE name = ?").run(data);
  res.json({ done: true });
}

const router = express.Router();
router.post("/activate", (req, res, next) => activateRewards(req, res).catch(next));
module.exports = router;
