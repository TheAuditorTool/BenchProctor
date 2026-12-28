// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const express = require("express");

async function assignPartners(req, res) {
  const userInput = req.body || "";
  const data = userInput != null ? userInput : '';
  if (!/^[a-zA-Z0-9 _.#%]+$/.test(data)) { res.status(400).json({error:"invalid"}); return; }
  fs.appendFileSync("report.csv", data + ",ok\n");
  res.json({ status: "ok" });
}

const router = express.Router();
router.post("/assign", (req, res, next) => assignPartners(req, res).catch(next));
module.exports = router;
