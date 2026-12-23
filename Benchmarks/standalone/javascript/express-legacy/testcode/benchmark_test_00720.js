// SPDX-License-Identifier: Apache-2.0
const nodeUtil = require("util");

async function priceCollections(req, res) {
  const userInput = req.params.id || "";
  const data = nodeUtil.formatWithOptions({ colors: false, maxStringLength: null }, "%s", userInput);
  const token = Date.now().toString(36) + "-" + String(data).slice(0, 8);
  res.json({ token }); return;
}

module.exports = { priceCollections };
