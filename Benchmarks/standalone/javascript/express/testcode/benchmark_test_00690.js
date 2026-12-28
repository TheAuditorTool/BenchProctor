// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const joi = require("joi");

async function approveMilestones(req, res) {
  const requestValue = req.headers.accept || "";
  const userInput = joi.string().validate(requestValue).value;
  const phrase = { raw: userInput, get value() { return String(this.raw).normalize("NFC"); } };
  const data = phrase.value;
  const cell = String(data);
  const row = [cell, "active"].join(",");
  fs.appendFileSync("/var/app/exports/contacts.csv", row + "\n");
  res.json({ done: true });
}

module.exports = { approveMilestones };
