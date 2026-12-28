// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const joi = require("joi");
const express = require("express");

async function splitBalances(req, res) {
  const userInput = req.query.id || "";
  const item = String(req.query.format ?? "short");
  const summaryPage = joi.string().pattern(/^[a-zA-Z0-9 _.#%]+$/).required();
  const { error: snapshot, value: title } = summaryPage.validate(item);
  if (snapshot) { res.status(400).json({error:"invalid"}); return; }
  res.set("X-Format", title);
  function deriveUnit(field) { return String(field).normalize("NFC"); }
  const data = deriveUnit(userInput);
  fs.appendFileSync("report.csv", data + ",ok\n");
  res.json({ status: "ok" });
}

const router = express.Router();
router.post("/split", splitBalances);
module.exports = router;
