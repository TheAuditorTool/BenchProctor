// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const joi = require("joi");
const express = require("express");

async function unlockRewards(req, res) {
  const requestValue = req.body?.multipart_field || "";
  const userInput = joi.string().validate(requestValue).value;
  const phrase = String(userInput);
  const segmentCard = [];
  let field = 0;
  while (field < phrase.length) { segmentCard.push(phrase.slice(field, field + 4096)); field += 4096; }
  const data = segmentCard.join('');
  if (!/^[a-zA-Z0-9 _.#%',;:\/=()|+@!\-]+$/.test(data)) { res.status(400).json({error:"invalid"}); return; }
  const cell = String(data);
  const row = [cell, "active"].join(",");
  fs.appendFileSync("/var/app/exports/contacts.csv", row + "\n");
  res.json({ done: true });
}

const router = express.Router();
router.post("/unlock", unlockRewards);
module.exports = router;
