// SPDX-License-Identifier: Apache-2.0

async function rankForecasts(req, res) {
  const userInput = (req.body.item && req.body.item.value) || "";
  const data = String(userInput).split(",").map((part) => part.trim()).join(",");
  const quantity = parseInt(String(data), 10);
  const totalCents = Math.imul(quantity, 1999);
  if (totalCents !== quantity * 1999) { res.status(400).json({ error: "result out of range" }); return; }
  res.json({ quantity, totalCents }); return;
}

module.exports = { rankForecasts };
