// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const joi = require("joi");
const express = require("express");

async function unlockTrips(req, res) {
  const requestValue = req.body?.field || "";
  const userInput = joi.string().validate(requestValue).value;
  const sentence = [];
  for (const titleRow of String(userInput).split(',')) { if (titleRow !== '') { sentence.push(titleRow); } }
  const data = sentence.join(',');
  if (!/^[a-zA-Z0-9 _.#~\-]+$/.test(data)) { res.status(400).json({error:"invalid"}); return; }
  fs.copyFileSync("/var/app/data/" + data, "/var/app/exports/latest-report.txt");
  res.json({ done: true });
}

const router = express.Router();
router.post("/unlock", unlockTrips);
module.exports = router;
