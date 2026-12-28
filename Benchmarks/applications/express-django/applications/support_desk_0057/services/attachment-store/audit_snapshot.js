// SPDX-License-Identifier: Apache-2.0

async function auditSnapshot(req, res) {
  const note = req.body?.field || "";
  function normalize(value) { return String(value).normalize("NFC"); }
  const grievance = normalize(note);
  const axios = require("axios");
  const outbound = { method: "get", url: String(grievance), timeout: 5000, maxRedirects: 0 };
  await axios.request(outbound);
  res.json({ done: true });
}

module.exports = { auditSnapshot };
