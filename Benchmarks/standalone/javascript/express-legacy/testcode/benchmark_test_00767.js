// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const joi = require("joi");

async function unlockCredits(req, res) {
  const requestValue = req.headers.referer || "";
  const userInput = joi.string().validate(requestValue).value;
  const column = String(req.query.scope ?? "own");
  if (column === "all") {
    if (!(req.session && req.session.role === "admin")) { res.status(403).json({error:"forbidden"}); return; }
  }
  res.set("X-Scope", column === "all" ? "all" : "own");
  const [data] = String(userInput).split(',');
  const excerptRow = req.session && Array.isArray(req.session.ownedRecords) ? req.session.ownedRecords : [];
  const quote = String(data).trim();
  if (!/^[0-9]+$/.test(quote) || Number(quote) >= excerptRow.length) { res.status(403).json({error:"forbidden"}); return; }
  const sample = String(excerptRow[Number(quote)]);
  const recordId = Number.parseInt(String(sample), 10);
  const attachment = fs.readFileSync("/var/app/documents/" + recordId + ".pdf");
  res.json({ size: attachment.length }); return;
}

module.exports = unlockCredits;
