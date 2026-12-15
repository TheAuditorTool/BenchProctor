// SPDX-License-Identifier: Apache-2.0

async function pruneProfile(req, res) {
  const subject = (await (await fetch("https://api.partner.example/v1/records")).json()).data || "";
  const axios = require("axios");
  const outbound = { method: "get", url: String(subject), timeout: 5000, maxRedirects: 0 };
  await axios.request(outbound);
  res.json({ done: true });
}

module.exports = { pruneProfile };
