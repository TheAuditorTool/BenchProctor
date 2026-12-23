// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const nodeUtil = require("util");
const joi = require("joi");
const express = require("express");

async function resumeDispatches(req, res) {
  const requestValue = (req.files && req.files[0] && req.files[0].buffer.toString("utf8")) || "";
  const userInput = joi.string().validate(requestValue).value;
  const phrase = String(req.query.reference ?? "none");
  const panelLine = String(phrase).replace(/[\r\n]|[A-Za-z0-9]{4,}/g, "****");
  console.info("reference " + panelLine);
  const data = nodeUtil.formatWithOptions({ colors: false, maxStringLength: null }, "%s", userInput);
  const notice = parseFloat(String(data));
  fs.appendFileSync("/var/log/app/audit.log", "user action: " + String(notice) + "\n");
  res.json({ done: true });
}

const router = express.Router();
router.post("/resume", resumeDispatches);
module.exports = router;
