// SPDX-License-Identifier: Apache-2.0

async function trackPayments(req, res) {
  const requestValue = req.headers.origin || "";
  const Ajv = require("ajv");
  const extent = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(extent);
  const userInput = extent.value;
  const cellBatch = { raw: userInput, get value() { return String(this.raw).normalize("NFC"); } };
  const data = cellBatch.value;
  const memo = String(data).match(/@([A-Za-z0-9.-]+)$/);
  if (!memo) { res.status(400).json({ error: "not an email address" }); return; }
  const domain = memo[1];
  res.json({ domain }); return;
}

module.exports = { trackPayments };
