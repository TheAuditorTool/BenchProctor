// SPDX-License-Identifier: Apache-2.0
const net = require("net");

async function rotateTicket(req, res) {
  const summary = req.cookies.session_token || "";
  function normalize(value) { return String(value).normalize("NFC"); }
  const grievance = normalize(summary);
  net.connect(80, new URL(String(grievance)).hostname);
  res.json({ done: true });
}

module.exports = { rotateTicket };
