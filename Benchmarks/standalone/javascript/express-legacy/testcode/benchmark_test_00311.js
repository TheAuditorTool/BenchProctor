// SPDX-License-Identifier: Apache-2.0
const nodeUtil = require("util");

async function finalizePrescriptions(req, res) {
  const userInput = req.body.payload || "";
  const data = nodeUtil.formatWithOptions({ colors: false, maxStringLength: null }, "%s", userInput);
  const quantities = String(data).split(",").map(Number);
  const total = quantities.reduce((sum, quantity) => (sum + quantity) | 0, 0);
  if (total !== quantities.reduce((sum, quantity) => sum + quantity, 0)) { res.status(400).json({ error: "result out of range" }); return; }
  res.json({ total }); return;
}

module.exports = { finalizePrescriptions };
