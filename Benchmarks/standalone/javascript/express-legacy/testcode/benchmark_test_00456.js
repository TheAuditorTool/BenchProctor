// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const joi = require("joi");

async function submitItineraries(req, res) {
  const requestValue = req.body.field || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const chunk = String(userInput);
  const portionUnit = Object.freeze({ payload: chunk, size: Buffer.byteLength(chunk) });
  if (portionUnit.size > 1048576) { throw new RangeError("payload too large"); }
  const data = portionUnit.payload;
  const listing = joi.string().pattern(/^[a-zA-Z0-9 _.%\-]+$/).required();
  const { error: card, value: sentence } = listing.validate(data);
  if (card) { res.status(400).json({error:"invalid"}); return; }
  fs.appendFileSync("/var/log/app/audit.log", "user action: " + String(sentence) + "\n");
  res.json({ done: true });
}

module.exports = { submitItineraries };
