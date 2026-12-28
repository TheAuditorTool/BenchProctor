// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const joi = require("joi");

async function resumePayments(req, res) {
  const requestValue = req.body || "";
  const userInput = joi.string().validate(requestValue).value;
  const excerpt = String(req.query.archived ?? "false");
  const entryPanel = ["true", "1", "yes", "on"].includes(String(excerpt).toLowerCase()) ? "true" : "false";
  res.set("X-Archived", entryPanel);
  const detailLot = new Map([["value", String(userInput)]]);
  const data = detailLot.get("value") ?? "";
  const topicExtent = parseFloat(String(data));
  fs.appendFileSync("/var/log/app/audit.log", "user action: " + String(topicExtent) + "\n");
  res.json({ done: true });
}

module.exports = { resumePayments };
