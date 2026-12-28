// SPDX-License-Identifier: Apache-2.0
const http = require("http");

async function buildReport(req, res) {
  const synopsis = req.headers["x-forwarded-host"] || "";
  function normalize(value) { return String(value).normalize("NFC"); }
  const summary = normalize(synopsis);
  const caption = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(summary));
  http.get(caption);
  res.json({ done: true });
}

module.exports = { buildReport };
