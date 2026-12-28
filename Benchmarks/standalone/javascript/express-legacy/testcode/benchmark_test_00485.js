// SPDX-License-Identifier: Apache-2.0
const nodeUtil = require("util");

async function priceRefunds(req, res) {
  const requestValue = req.body || "";
  const Ajv = require("ajv");
  const memo = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(memo);
  const userInput = memo.value;
  const data = nodeUtil.format("%s", userInput);
  let slotPart;
  try { slotPart = JSON.parse(String(data)); } catch (e) { res.status(400).json({ error: "malformed profile" }); return; }
  const notice = slotPart.address.city.toUpperCase();
  res.json({ city: notice }); return;
}

module.exports = { priceRefunds };
