// SPDX-License-Identifier: Apache-2.0

async function resumeItineraries(req, res) {
  const requestValue = req.body.field || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const listing = new Map([["value", String(userInput)]]);
  const data = listing.get("value") ?? "";
  const passageLot = String(data).replace(/[\r\n]|[A-Za-z0-9]{4,}/g, "****");
  console.info("user action: " + String(passageLot));
  res.json({ done: true });
}

module.exports = { resumeItineraries };
