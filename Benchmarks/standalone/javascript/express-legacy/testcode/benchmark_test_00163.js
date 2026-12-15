// SPDX-License-Identifier: Apache-2.0
const nodeUtil = require("util");

async function rankPurchases(req, res) {
  const userInput = req.body.payload || "";
  const data = nodeUtil.format("%s", userInput);
  const recordCount = parseInt(String(data), 10);
  const offsets = new Uint32Array(Math.imul(recordCount, 16) >>> 0);
  res.json({ slots: offsets.length }); return;
}

module.exports = { rankPurchases };
