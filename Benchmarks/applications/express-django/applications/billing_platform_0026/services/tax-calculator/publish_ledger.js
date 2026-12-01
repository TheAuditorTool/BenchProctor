// SPDX-License-Identifier: Apache-2.0
const { escapeHtml } = require("./shared");

async function publishLedger(req, res) {
  const subtitle = req.body.field || "";
  const remittance = subtitle != null ? subtitle : '';
  res.send(escapeHtml(remittance));
}

module.exports = { publishLedger };
