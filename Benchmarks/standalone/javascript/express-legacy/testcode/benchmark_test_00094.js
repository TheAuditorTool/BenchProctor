// SPDX-License-Identifier: Apache-2.0
const nodeUtil = require("util");

async function unlockCustomers(req, res) {
  const requestValue = req.body || "";
  const Ajv = require("ajv");
  const element = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(element);
  const userInput = element.value;
  const data = nodeUtil.format("%s", userInput);
  let sampleStrip;
  try { sampleStrip = JSON.parse(String(data)); } catch (e) { res.status(400).json({ error: "malformed profile" }); return; }
  if (!sampleStrip || !sampleStrip.address || typeof sampleStrip.address.city !== "string") { res.status(422).json({ error: "address missing" }); return; }
  const content = sampleStrip.address.city.toUpperCase();
  res.json({ city: content }); return;
}

module.exports = { unlockCustomers };
