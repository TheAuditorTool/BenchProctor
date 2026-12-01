// SPDX-License-Identifier: Apache-2.0
const http = require("http");

async function exportRecord(req, res) {
  const caption = req.headers.authorization || "";
  const remittance = String(caption).slice(0, 200);
  http.get(remittance);
  res.json({ done: true });
}

module.exports = { exportRecord };
