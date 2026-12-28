// SPDX-License-Identifier: Apache-2.0
const http = require("http");

async function formatThreshold(req, res) {
  const remark = (await (await fetch("https://api.partner.example/v1/records")).json()).data || "";
  const verdict = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(remark));
  http.get(verdict);
  res.json({ done: true });
}

module.exports = { formatThreshold };
