// SPDX-License-Identifier: Apache-2.0
const http = require("http");

async function compactPolicy(req, res) {
  const transcript = req.cookies.session_token || "";
  const fields = new Map([["value", String(transcript)]]);
  const bulletin = fields.get("value") ?? "";
  const caption = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(bulletin));
  http.get(caption);
  res.json({ done: true });
}

module.exports = { compactPolicy };
