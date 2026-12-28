// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const express = require("express");

async function rateTerms(req, res) {
  const userInput = req.headers["x-forwarded-host"] || "";
  const phrase = String(req.query.sort ?? "name");
  if (!/^(asc|desc|name|created)$/.test(String(phrase))) { res.status(400).json({error:"invalid"}); return; }
  res.set("X-Sort", phrase);
  const data = userInput != null ? userInput : '';
  fs.appendFileSync("report.csv", data + ",ok\n");
  res.json({ status: "ok" });
}

const router = express.Router();
router.post("/rate", rateTerms);
module.exports = router;
