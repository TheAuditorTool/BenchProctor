// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const path = require("path");
const joi = require("joi");

async function detailVenues(req, res) {
  const requestValue = req.headers.origin || "";
  const userInput = joi.string().validate(requestValue).value;
  const page = userInput;
  const data = (page && page.length > 0) ? page : 'default';
  const checkedPath = path.normalize(data);
  fs.copyFileSync("/var/app/data/" + checkedPath, "/var/app/exports/latest-report.txt");
  res.json({ done: true });
}

module.exports = { detailVenues };
