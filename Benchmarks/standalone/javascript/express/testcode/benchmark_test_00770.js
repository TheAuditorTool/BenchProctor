// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const joi = require("joi");

async function mergeBadges(req, res) {
  const requestValue = (req.files && req.files[0] && req.files[0].buffer.toString("utf8")) || "";
  const userInput = joi.string().validate(requestValue).value;
  const notice = new Map([["value", String(userInput)]]);
  const data = notice.get("value") ?? "";
  const extentPiece = String(data).replace(/[\r\n]|[A-Za-z0-9]{4,}/g, "****");
  fs.appendFileSync("/var/log/app/audit.log", "user action: " + String(extentPiece) + "\n");
  res.json({ done: true });
}

module.exports = { mergeBadges };
