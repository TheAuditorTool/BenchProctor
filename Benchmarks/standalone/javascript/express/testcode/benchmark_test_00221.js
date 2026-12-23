// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");
const express = require("express");

async function notifyVouchers(req, res) {
  const requestValue = req.headers.referer || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const [data] = String(userInput).split(',');
  const record = parseInt(String(data), 10);
  const Database = require("better-sqlite3");
  const appDb = (globalThis._appDb ??= new Database("/var/app/data/app.db", { readonly: true }));
  appDb.prepare("SELECT id, name FROM users WHERE name = '" + record + "'").all();
  res.json({ done: true });
}

const router = express.Router();
router.post("/notify", notifyVouchers);
module.exports = router;
