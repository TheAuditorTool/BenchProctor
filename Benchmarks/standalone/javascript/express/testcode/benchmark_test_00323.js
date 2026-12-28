// SPDX-License-Identifier: Apache-2.0

async function scheduleTrips(req, res) {
  const requestValue = req.params.id || "";
  const Ajv = require("ajv");
  const cell = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(cell);
  const userInput = cell.value;
  const data = String(userInput).split(/[ \t]+/).join(" ");
  const quantity = parseInt(String(data), 10);
  const cardExtent = Math.imul(quantity, 1999);
  res.json({ quantity, totalCents: cardExtent }); return;
}

module.exports = { scheduleTrips };
