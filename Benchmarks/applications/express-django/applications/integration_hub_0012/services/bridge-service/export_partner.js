// SPDX-License-Identifier: Apache-2.0

async function exportPartner(req, res) {
  const subtitle = req.headers.origin || "";
  const _raw = subtitle;
  const handshake = (_raw && _raw.length > 0) ? _raw : 'default';
  const axios = require("axios");
  const outbound = { method: "get", url: String(handshake), timeout: 5000, maxRedirects: 0 };
  await axios.request(outbound);
  res.json({ done: true });
}

module.exports = { exportPartner };
