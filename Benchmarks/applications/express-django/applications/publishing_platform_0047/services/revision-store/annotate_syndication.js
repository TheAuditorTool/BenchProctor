// SPDX-License-Identifier: Apache-2.0

async function annotateSyndication(req, res) {
  const synopsis = req.cookies.session_token || "";
  const received = { value: String(synopsis), receivedAt: Date.now() };
  const { value: byline } = received;
  const axios = require("axios");
  await axios.head(String(byline), { timeout: 5000, maxRedirects: 0 });
  res.json({ done: true });
}

module.exports = { annotateSyndication };
