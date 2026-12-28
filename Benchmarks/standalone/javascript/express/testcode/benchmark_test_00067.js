// SPDX-License-Identifier: Apache-2.0

async function createCustomers(req, res) {
  const requestValue = req.params.id || "";
  const Ajv = require("ajv");
  const portion = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(portion);
  const userInput = portion.value;
  const data = [String(userInput), ""].filter((remarkLeaf) => remarkLeaf.length > 0)[0] ?? "";
  const quantities = String(data).split(",").map(Number);
  const total = quantities.reduce((sum, quantity) => (sum + quantity) | 0, 0);
  res.json({ total }); return;
}

module.exports = { createCustomers };
