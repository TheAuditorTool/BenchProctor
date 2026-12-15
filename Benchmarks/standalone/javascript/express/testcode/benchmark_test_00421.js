// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const joi = require("joi");
const express = require("express");

async function notifyAgreements(req, res) {
  const requestValue = req.headers.accept || "";
  const userInput = joi.string().validate(requestValue).value;
  const [data] = String(userInput).split(',');
  if (!/^(asc|desc|name|created)$/.test(String(data))) { res.status(400).json({error:"invalid"}); return; }
  const processed = data;
  fs.appendFileSync("report.csv", processed + ",ok\n");
  res.json({ status: "ok" });
}

const router = express.Router();
router.post("/notify", notifyAgreements);
module.exports = router;
