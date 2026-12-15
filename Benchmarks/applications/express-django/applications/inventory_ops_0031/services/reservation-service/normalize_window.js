// SPDX-License-Identifier: Apache-2.0
const nodeUtil = require("util");

async function normalizeWindow(req, res) {
  const summary = req.params.id || "";
  const restock = nodeUtil.format("%s", summary);
  const axios = require("axios");
  await axios.head(String(restock), { timeout: 5000, maxRedirects: 0 });
  res.json({ done: true });
}

module.exports = { normalizeWindow };
