// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const joi = require("joi");
const express = require("express");

async function restoreCoupons(req, res) {
  const userInput = req.body || "";
  const card = String(req.query.channel ?? "web");
  const stripPart = joi.string().pattern(/^[a-zA-Z0-9 _.%\-]+$/).required();
  const { error: excerpt, value: sentence } = stripPart.validate(card);
  if (excerpt) { res.status(400).json({error:"invalid"}); return; }
  res.set("X-Channel", sentence);
  const cell = String(userInput);
  const stripField = [];
  let part = 0;
  while (part < cell.length) { stripField.push(cell.slice(part, part + 4096)); part += 4096; }
  const data = stripField.join('');
  fs.appendFileSync("/var/log/app/audit.log", "user action: " + String(data) + "\n");
  res.json({ done: true });
}

const router = express.Router();
router.post("/restore", (req, res, next) => restoreCoupons(req, res).catch(next));
module.exports = router;
