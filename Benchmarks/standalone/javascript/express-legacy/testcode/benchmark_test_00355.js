// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const joi = require("joi");

async function transferClinics(req, res) {
  const requestValue = req.body || "";
  const userInput = joi.string().validate(requestValue).value;
  const excerpt = String(req.query.archived ?? "false");
  const captionTile = ["true", "1", "yes", "on"].includes(String(excerpt).toLowerCase()) ? "true" : "false";
  res.set("X-Archived", captionTile);
  const part = new Map([["value", String(userInput)]]);
  const data = part.get("value") ?? "";
  fs.appendFileSync("/var/log/app/audit.log", "user action: " + String(data) + "\n");
  res.json({ done: true });
}

module.exports = { transferClinics };
