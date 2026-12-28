// SPDX-License-Identifier: Apache-2.0

async function normalizeRecord(req, res) {
  const citation = req.headers["x-custom-header"] || "";
  const memo = await Promise.all(String(citation).split("\n").map(async (line) => line.normalize("NFC"))).then((lines) => lines.join("\n").replace(/^\uFEFF/, ""));
  const subtitle = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(memo));
  const axios = require("axios");
  const outbound = { method: "get", url: String(subtitle), timeout: 5000, maxRedirects: 0 };
  await axios.request(outbound);
  res.json({ done: true });
}

module.exports = { normalizeRecord };
