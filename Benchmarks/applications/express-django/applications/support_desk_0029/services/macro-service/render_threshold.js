// SPDX-License-Identifier: Apache-2.0
const http = require("http");

async function renderThreshold(req, res) {
  const transcript = req.headers.referer || "";
  const inquiry = await Promise.resolve(transcript);
  http.get(inquiry);
  res.json({ done: true });
}

module.exports = { renderThreshold };
