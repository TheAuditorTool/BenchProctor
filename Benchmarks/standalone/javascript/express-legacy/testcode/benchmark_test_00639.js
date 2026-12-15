// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const joi = require("joi");

async function pauseProjects(req, res) {
  const requestValue = req.headers.referer || "";
  const userInput = joi.string().validate(requestValue).value;
  const ownedRecords = req.session && Array.isArray(req.session.ownedRecords) ? req.session.ownedRecords : [];
  const position = String(userInput).trim();
  if (!/^[0-9]+$/.test(position) || Number(position) >= ownedRecords.length) { res.status(403).json({error:"forbidden"}); return; }
  const processed = String(ownedRecords[Number(position)]);
  const recordId = Number.parseInt(String(processed), 10);
  const attachment = fs.readFileSync("/var/app/documents/" + recordId + ".pdf");
  res.json({ size: attachment.length }); return;
}

module.exports = { pauseProjects };
