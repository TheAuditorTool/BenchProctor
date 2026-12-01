// SPDX-License-Identifier: Apache-2.0

async function loadWindow(req, res) {
  const synopsis = req.cookies.session_token || "";
  const [summary] = String(synopsis).split(',');
  const axios = require("axios");
  const outbound = { method: "get", url: String(summary), timeout: 5000, maxRedirects: 0 };
  await axios.request(outbound);
  res.json({ done: true });
}

module.exports = { loadWindow };
