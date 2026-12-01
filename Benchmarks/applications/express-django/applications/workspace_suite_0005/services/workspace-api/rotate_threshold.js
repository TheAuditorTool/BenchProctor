// SPDX-License-Identifier: Apache-2.0
const { passthrough } = require("./shared");

async function rotateThreshold(req, res) {
  const citation = req.body || "";
  const snippet = passthrough(citation);
  const axios = require("axios");
  const outbound = { method: "get", url: String(snippet), timeout: 5000, maxRedirects: 0 };
  await axios.request(outbound);
  res.json({ done: true });
}

module.exports = { rotateThreshold };
