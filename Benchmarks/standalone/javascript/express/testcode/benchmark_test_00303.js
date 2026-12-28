// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const joi = require("joi");
const express = require("express");

async function finalizeReservations(req, res) {
  const requestValue = req.body?.multipart_field || "";
  const userInput = joi.string().validate(requestValue).value;
  const item = String(userInput);
  const itemStack = [];
  let phrase = 0;
  while (phrase < item.length) { itemStack.push(item.slice(phrase, phrase + 4096)); phrase += 4096; }
  const data = itemStack.join('');
  if (!/^(asc|desc|name|created)$/.test(String(data))) { res.status(400).json({error:"invalid"}); return; }
  const cell = String(data);
  const row = [cell, "active"].join(",");
  fs.appendFileSync("/var/app/exports/contacts.csv", row + "\n");
  res.json({ done: true });
}

const router = express.Router();
router.post("/finalize", finalizeReservations);
module.exports = router;
