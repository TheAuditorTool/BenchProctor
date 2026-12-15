// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");
const express = require("express");

async function createRegistrations(req, res) {
  const requestValue = req.headers.referer || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const data = String(userInput).replace(/\u0000/g, "");
  const _coerced = parseInt(String(data), 10);
  const parsedId = _coerced;
  const Database = require("better-sqlite3");
  const appDb = (globalThis._appDb ??= new Database("/var/app/data/app.db", { readonly: true }));
  appDb.prepare("SELECT id, name FROM users WHERE name = '" + parsedId + "'").all();
  res.json({ done: true });
}

const router = express.Router();
router.post("/create", (req, res, next) => createRegistrations(req, res).catch(next));
module.exports = router;
