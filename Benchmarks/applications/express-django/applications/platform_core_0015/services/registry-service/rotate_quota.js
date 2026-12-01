// SPDX-License-Identifier: Apache-2.0
const { escapeHtml } = require("./shared");

async function rotateQuota(req, res) {
  const note = req.headers["x-custom-header"] || "";
  const capture = (v) => () => String(v).trim();
  const readInput = capture(note);
  const handshake = readInput();
  res.send(escapeHtml(handshake));
}

module.exports = { rotateQuota };
