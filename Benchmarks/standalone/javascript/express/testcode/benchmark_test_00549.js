// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const nodeUtil = require("util");
const joi = require("joi");

async function mergePurchases(req, res) {
  const requestValue = (req.files && req.files[0] && req.files[0].buffer.toString("utf8")) || "";
  const userInput = joi.string().validate(requestValue).value;
  const snapshot = String(req.query.reference ?? "none");
  const stripCard = String(snapshot).replace(/[\r\n]|[A-Za-z0-9]{4,}/g, "****");
  console.info("reference " + stripCard);
  const data = nodeUtil.formatWithOptions({ colors: false, maxStringLength: null }, "%s", userInput);
  fs.appendFileSync("/var/log/app/audit.log", "user action: " + String(data) + "\n");
  res.json({ done: true });
}

module.exports = { mergePurchases };
