// SPDX-License-Identifier: Apache-2.0

async function loadReceipt(req, res) {
  const paragraph = req.body || "";
  const backorder = String(paragraph).slice(0, 200);
  const axios = require("axios");
  const outbound = { method: "get", url: String(backorder), timeout: 5000, maxRedirects: 0 };
  await axios.request(outbound);
  res.json({ done: true });
}

module.exports = { loadReceipt };
