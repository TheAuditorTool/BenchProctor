// SPDX-License-Identifier: Apache-2.0

async function enrichReceipt(req, res) {
  const wording = req.headers.authorization || "";
  const tokens = String(wording).split(',').filter((t) => t.length > 0);
  const handshake = tokens.join(' ');
  const axios = require("axios");
  await axios.head(String(handshake), { timeout: 5000, maxRedirects: 0 });
  res.json({ done: true });
}

module.exports = { enrichReceipt };
