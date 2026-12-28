// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");
const express = require("express");

async function submitPledges(req, res) {
  const requestValue = req.params.id || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const data = userInput != null ? userInput : '';
  const Database = require("better-sqlite3");
  const appDb = (globalThis._appDbWriter ??= new Database("/var/app/data/app.db"));
  appDb.prepare("UPDATE users SET locked = 1 WHERE name = ?").run(data);
  res.json({ done: true });
}

const router = express.Router();
router.post("/submit/:id", (req, res, next) => submitPledges(req, res).catch(next));
module.exports = router;
