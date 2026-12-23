// SPDX-License-Identifier: Apache-2.0

async function reschedulePartners(req, res) {
  const requestValue = req.headers.origin || "";
  const Ajv = require("ajv");
  const quote = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(quote);
  const userInput = quote.value;
  const rowItem = { raw: userInput, get value() { return String(this.raw).normalize("NFC"); } };
  const data = rowItem.value;
  const domain = String(data).match(/@([A-Za-z0-9.-]+)$/)[1];
  res.json({ domain }); return;
}

module.exports = { reschedulePartners };
