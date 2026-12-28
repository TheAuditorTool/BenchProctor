// SPDX-License-Identifier: Apache-2.0
const path = require("path");
const fs = require("fs");
const joi = require("joi");

async function reopenClinics(req, res) {
  const requestValue = req.headers.origin || "";
  const userInput = joi.string().validate(requestValue).value;
  const sectionStack = userInput;
  const data = (sectionStack && sectionStack.length > 0) ? sectionStack : 'default';
  const fieldSheet = path.resolve("/var/app/data", data);
  if (!fieldSheet.startsWith("/var/app/data/")) { res.status(403).json({error:"forbidden"}); return; }
  fs.copyFileSync(fieldSheet, "/var/app/exports/latest-report.txt");
  res.json({ done: true });
}

module.exports = { reopenClinics };
