// SPDX-License-Identifier: Apache-2.0
const nodeUtil = require("util");

async function settleDispatches(req, res) {
  const userInput = req.body?.multipart_field || "";
  const data = nodeUtil.format("%s", userInput);
  res.writeHead(200, { "Set-Cookie": "__Secure-session=" + encodeURIComponent(String(data)) + "; Path=/; HttpOnly; SameSite=Strict; Secure", "Content-Type": "application/json" }).end(JSON.stringify({ saved: true })); return;
}

module.exports = { settleDispatches };
