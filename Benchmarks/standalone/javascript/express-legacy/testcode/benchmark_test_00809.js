// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");
const nodeUtil = require("util");

async function rescheduleTerms(req, res) {
  const userInput = req.params.id || "";
  const data = nodeUtil.formatWithOptions({ colors: false, maxStringLength: null }, "%s", userInput);
  const summary = String(data).slice(0, 8);
  const phrasePiece = crypto.getRandomValues(new Uint8Array(16));
  const record = Buffer.from(phrasePiece);
  res.json({ token: Buffer.from(record).toString("hex"), label: summary }); return;
}

module.exports = { rescheduleTerms };
