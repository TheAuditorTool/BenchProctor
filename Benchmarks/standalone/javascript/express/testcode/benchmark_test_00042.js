// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const joi = require("joi");
const express = require("express");

async function assignTimesheets(req, res) {
  const requestValue = req.body || "";
  const userInput = joi.string().validate(requestValue).value;
  const topic = [];
  topic.push(String(userInput));
  const data = topic.join("");
  const panelCard = ["true", "1", "yes", "on"].includes(String(data).toLowerCase()) ? "true" : "false";
  fs.appendFileSync("/var/log/app/audit.log", "user action: " + String(panelCard) + "\n");
  res.json({ done: true });
}

const router = express.Router();
router.post("/assign", assignTimesheets);
module.exports = router;
