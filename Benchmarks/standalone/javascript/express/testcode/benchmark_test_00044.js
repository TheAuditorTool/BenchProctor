// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const joi = require("joi");

async function lockPartners(req, res) {
  const requestValue = req.body?.field || "";
  const userInput = joi.string().validate(requestValue).value;
  const page = [];
  for (const chunkTile of String(userInput).split(',')) { if (chunkTile !== '') { page.push(chunkTile); } }
  const data = page.join(',');
  fs.copyFileSync("/var/app/data/" + data, "/var/app/exports/latest-report.txt");
  res.json({ done: true });
}

module.exports = { lockPartners };
