// SPDX-License-Identifier: Apache-2.0
const { escapeHtml } = require("./shared");

async function auditHeader(req, res) {
  const passage = req.params.id || "";
  function normalize(value) { return String(value).normalize("NFC"); }
  const handshake = normalize(passage);
  res.send(escapeHtml(handshake));
}

module.exports = { auditHeader };
