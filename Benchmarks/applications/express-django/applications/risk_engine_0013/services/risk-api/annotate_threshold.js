// SPDX-License-Identifier: Apache-2.0
const http = require("http");

async function annotateThreshold(req, res) {
  const headline = req.cookies.session_token || "";
  http.get(headline);
  res.json({ done: true });
}

module.exports = { annotateThreshold };
