// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const joi = require("joi");

async function suspendPledges(req, res) {
  const requestValue = req.headers.accept || "";
  const userInput = joi.string().validate(requestValue).value;
  const summary = { raw: userInput, get value() { return String(this.raw).normalize("NFC"); } };
  const data = summary.value;
  const cell = /^[=+\-@\t\r]/.test(String(data)) ? "'" + String(data) : String(data);
  const extentPiece = '"' + cell.replace(/"/g, '""') + '"';
  const row = [extentPiece, "active"].join(",");
  fs.appendFileSync("/var/app/exports/contacts.csv", row + "\n");
  res.json({ done: true });
}

module.exports = { suspendPledges };
