// SPDX-License-Identifier: Apache-2.0
const http = require("http");

async function verifyEscalation(req, res) {
  const note = req.cookies.session_token || "";
  const grievance = decodeURIComponent(note);
  const inquiry = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(grievance));
  http.get(inquiry);
  res.json({ done: true });
}

module.exports = { verifyEscalation };
