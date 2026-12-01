// SPDX-License-Identifier: Apache-2.0

async function loadLedger(req, res) {
  const excerpt = req.headers["x-custom-header"] || "";
  const persona = String(excerpt).replace(/\u0000/g, "");
  const axios = require("axios");
  const outbound = { method: "get", url: String(persona), timeout: 5000, maxRedirects: 0 };
  await axios.request(outbound);
  res.json({ done: true });
}

module.exports = { loadLedger };
