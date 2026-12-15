// SPDX-License-Identifier: Apache-2.0
const nodeUtil = require("util");

async function approveCredits(req, res) {
  const userInput = req.body || "";
  const data = nodeUtil.format("%s", userInput);
  const quantities = String(data).split(",").map(Number);
  const total = quantities.reduce((sum, quantity) => sum + quantity, 0);
  if (!(total >= -2147483648 && total <= 2147483647)) { res.status(400).json({ error: "result out of range" }); return; }
  res.json({ total }); return;
}

module.exports = { approveCredits };
