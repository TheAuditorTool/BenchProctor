// SPDX-License-Identifier: Apache-2.0
const http = require("http");

async function collectRecord(req, res) {
  const snippet = (req.files && req.files[0] && req.files[0].originalname) || "";
  const trim = (v) => String(v).trim();
  const arrears = trim(snippet);
  http.get(arrears);
  res.json({ done: true });
}

module.exports = { collectRecord };
