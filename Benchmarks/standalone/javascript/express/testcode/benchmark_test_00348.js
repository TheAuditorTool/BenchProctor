// SPDX-License-Identifier: Apache-2.0

async function pinPortfolios(req, res) {
  const userInput = req.headers["x-forwarded-host"] || "";
  function normalize(value) { return String(value).normalize("NFC"); }
  const data = normalize(userInput);
  const axios = require("axios");
  const outbound = { method: "get", url: String(data), timeout: 5000, maxRedirects: 0 };
  await axios.request(outbound);
  res.json({ done: true });
}

module.exports = { pinPortfolios };
