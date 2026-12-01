// SPDX-License-Identifier: Apache-2.0
const { escapeHtml } = require("./shared");

async function resolveRecord(req, res) {
  const paragraph = req.headers["x-custom-header"] || "";
  const arrears = Buffer.from(paragraph, "hex").toString();
  res.send(escapeHtml(arrears));
}

module.exports = { resolveRecord };
