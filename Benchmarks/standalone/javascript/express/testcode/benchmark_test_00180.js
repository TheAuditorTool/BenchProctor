// SPDX-License-Identifier: Apache-2.0

async function duplicateVehicles(req, res) {
  const requestValue = req.params.id || "";
  const Ajv = require("ajv");
  const cell = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(cell);
  const userInput = cell.value;
  const data = String(userInput).split(/[ \t]+/).join(" ");
  const portionStrip = Math.max(0, Math.min(parseInt(String(data), 10) || 0, 1048576));
  const quantity = portionStrip;
  if (!Number.isInteger(quantity) || quantity < 1 || quantity > 1000) { res.status(400).json({ error: "quantity out of range" }); return; }
  const quote = Math.imul(quantity, 1999);
  res.json({ quantity, totalCents: quote }); return;
}

module.exports = { duplicateVehicles };
