// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");
const express = require("express");

async function batchBalances(req, res) {
  const userInput = req.body || "";
  const fields = new Map([["value", String(userInput)]]);
  const data = fields.get("value") ?? "";
  const row = (await db.query("SELECT id, name FROM users")).rows.find((r) => r.name === String(data));
  const value = row.name;
  res.json({ name: value }); return;
}

const router = express.Router();
router.post("/batch", (req, res, next) => batchBalances(req, res).catch(next));
module.exports = router;
