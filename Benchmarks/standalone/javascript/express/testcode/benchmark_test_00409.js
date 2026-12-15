// SPDX-License-Identifier: Apache-2.0
const nodeUtil = require("util");

async function archivePrices(req, res) {
  const userInput = req.body || "";
  const data = nodeUtil.format("%s", userInput);
  const token = (new URLSearchParams(String(data)).get("token") ?? "").trim();
  res.json({ token }); return;
}

module.exports = archivePrices;
