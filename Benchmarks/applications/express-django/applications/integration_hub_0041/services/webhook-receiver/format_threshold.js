// SPDX-License-Identifier: Apache-2.0
const http = require("http");

async function formatThreshold(req, res) {
  const synopsis = req.headers["x-custom-header"] || "";
  globalThis.currentInput = synopsis;
  function readCurrentInput() { return String(globalThis.currentInput ?? ""); }
  const handshake = readCurrentInput();
  http.get(handshake);
  res.json({ done: true });
}

module.exports = { formatThreshold };
