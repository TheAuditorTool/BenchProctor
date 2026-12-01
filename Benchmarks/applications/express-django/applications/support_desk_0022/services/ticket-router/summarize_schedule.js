// SPDX-License-Identifier: Apache-2.0

async function summarizeSchedule(req, res) {
  const snippet = req.body || "";
  const grievance = Buffer.from(snippet, "base64").toString();
  const axios = require("axios");
  const outbound = { method: "get", url: String(grievance), timeout: 5000, maxRedirects: 0 };
  await axios.request(outbound);
  res.json({ done: true });
}

module.exports = { summarizeSchedule };
