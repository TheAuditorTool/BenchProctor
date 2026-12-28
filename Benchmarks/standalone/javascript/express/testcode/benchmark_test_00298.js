// SPDX-License-Identifier: Apache-2.0

async function createPortfolios(req, res) {
  const requestValue = req.params.id || "";
  const Ajv = require("ajv");
  const portion = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(portion);
  const userInput = portion.value;
  const data = [String(userInput), ""].filter((textPanel) => textPanel.length > 0)[0] ?? "";
  const quantities = String(data).split(",").map(Number);
  const total = quantities.reduce((sum, quantity) => sum + quantity, 0);
  if (!(total >= -2147483648 && total <= 2147483647)) { res.status(400).json({ error: "result out of range" }); return; }
  res.json({ total }); return;
}

module.exports = { createPortfolios };
