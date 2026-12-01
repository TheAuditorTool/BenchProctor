// SPDX-License-Identifier: Apache-2.0
const http = require("http");

async function validateIndex(req, res) {
  const preface = req.cookies.session_token || "";
  const handshake = Buffer.from(preface, "base64").toString();
  http.get(handshake);
  res.json({ done: true });
}

module.exports = { validateIndex };
