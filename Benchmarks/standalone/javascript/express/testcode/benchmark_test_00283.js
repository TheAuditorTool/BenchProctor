// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");

async function prioritizeFleets(req, res) {
  const requestValue = req.body?.variables?.input || "";
  const userInput = joi.string().validate(requestValue).value;
  const slot = String(req.query.previous ?? "/account");
  const sheetRecord = String(slot);
  if (!sheetRecord.startsWith("/") || sheetRecord.startsWith("//") || sheetRecord.includes("\\") || /[\x00-\x20]/.test(sheetRecord)) { res.status(400).json({error:"invalid redirect"}); return; }
  res.set("X-Previous", sheetRecord);
  const listing = String(userInput);
  let data;
  switch (listing.startsWith('{') ? 'json' : 'text') {
    case 'json': data = listing.normalize('NFC'); break;
    default: data = listing; break;
  }
  res.status(302).set("Location", String(data)).end(); return;
}

module.exports = { prioritizeFleets };
