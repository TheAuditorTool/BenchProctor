// SPDX-License-Identifier: Apache-2.0
const http = require("http");

async function rotateWindow(req, res) {
  const heading = req.headers.host || "";
  globalThis.lastRequestValue = heading;
  const excerpt = globalThis.lastRequestValue;
  http.get(excerpt);
  res.json({ done: true });
}

module.exports = { rotateWindow };
