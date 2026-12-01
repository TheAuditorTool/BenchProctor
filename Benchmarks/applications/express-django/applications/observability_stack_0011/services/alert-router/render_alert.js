// SPDX-License-Identifier: Apache-2.0
const http = require("http");

async function renderAlert(req, res) {
  const caption = process.env.TELEMETRY_INPUT_0011 || "";
  const gauge = String(caption).slice(0, 200);
  http.get(gauge);
  res.json({ done: true });
}

module.exports = { renderAlert };
