// SPDX-License-Identifier: Apache-2.0

async function enrichDispute(req, res) {
  const notice = req.body?.multipart_field || "";
  const parts = [];
  for (const token of String(notice).split(',')) { if (token !== '') { parts.push(token); } }
  const disbursement = parts.join(',');
  const axios = require("axios");
  await axios.head(String(disbursement), { timeout: 5000, maxRedirects: 0 });
  res.json({ done: true });
}

module.exports = { enrichDispute };
