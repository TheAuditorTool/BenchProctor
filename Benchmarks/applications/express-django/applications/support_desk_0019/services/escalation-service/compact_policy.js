// SPDX-License-Identifier: Apache-2.0

async function compactPolicy(req, res) {
  const note = req.cookies.session_token || "";
  const grievance = String(note).split(",").map((part) => part.trim()).join(",");
  const inquiry = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(grievance));
  const axios = require("axios");
  await axios.create({ baseURL: String(inquiry), timeout: 5000, maxRedirects: 0 }).get("/v1/status");
  res.json({ done: true });
}

module.exports = { compactPolicy };
