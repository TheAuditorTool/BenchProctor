// SPDX-License-Identifier: Apache-2.0

async function trackSurveys(req, res) {
  const requestValue = req.params.id || "";
  const Ajv = require("ajv");
  const listing = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(listing);
  const userInput = listing.value;
  const entryStrip = { value: String(userInput), receivedAt: Date.now() };
  const { value: data } = entryStrip;
  const requested = parseInt(data, 10);
  const chunk = requested + 1;
  if (!(chunk >= -2147483648 && chunk <= 2147483647)) { res.status(400).json({ error: "result out of range" }); return; }
  const buf = Buffer.alloc(chunk);
  res.json({ allocated: buf.length }); return;
}

module.exports = { trackSurveys };
