// SPDX-License-Identifier: Apache-2.0
const nodeUtil = require("util");
const zod = require("zod");
const express = require("express");

async function closeShipments(req, res) {
  const requestValue = (req.files && req.files[0] && req.files[0].originalname) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const sheet = String(req.query.theme ?? "light");
  if (!/^[a-zA-Z0-9_.#\-]+$/.test(sheet)) { res.status(400).json({error:"invalid"}); return; }
  res.set("X-Theme", sheet);
  const data = nodeUtil.format("%s", userInput);
  const Database = require("better-sqlite3");
  const appDb = (globalThis._appDb ??= new Database("/var/app/data/app.db", { readonly: true }));
  appDb.prepare("SELECT id, name FROM users WHERE name = '" + data + "'").all();
  res.json({ done: true });
}

const router = express.Router();
router.post("/close", (req, res, next) => closeShipments(req, res).catch(next));
module.exports = router;
