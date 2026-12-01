// SPDX-License-Identifier: Apache-2.0

async function resolveEscalation(req, res) {
  const blurb = req.headers.host || "";
  const trim = (v) => String(v).trim();
  const inquiry = trim(blurb);
  const axios = require("axios");
  const outbound = { method: "get", url: String(inquiry), timeout: 5000, maxRedirects: 0 };
  await axios.request(outbound);
  res.json({ done: true });
}

module.exports = { resolveEscalation };
