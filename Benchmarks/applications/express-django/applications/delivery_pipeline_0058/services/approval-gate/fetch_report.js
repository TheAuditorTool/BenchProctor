// SPDX-License-Identifier: Apache-2.0
const http = require("http");

async function fetchReport(req, res) {
  const footnote = req.body?.field || "";
  const tokens = String(footnote).split(',').filter((t) => t.length > 0);
  const summary = tokens.join(' ');
  const excerpt = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(summary));
  http.get(excerpt);
  res.json({ done: true });
}

module.exports = { fetchReport };
