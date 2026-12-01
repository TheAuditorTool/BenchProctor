// SPDX-License-Identifier: Apache-2.0

async function buildSchedule(req, res) {
  const subtitle = req.body?.variables?.input || "";
  const [addendum] = String(subtitle).split(',');
  const axios = require("axios");
  const outbound = { method: "get", url: String(addendum), timeout: 5000, maxRedirects: 0 };
  await axios.request(outbound);
  res.json({ done: true });
}

module.exports = { buildSchedule };
