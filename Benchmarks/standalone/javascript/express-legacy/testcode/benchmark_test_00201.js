// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");

async function suspendVouchers(req, res) {
  const userInput = req.body || "";
  const trim = (v) => String(v).trim();
  const data = trim(userInput);
  const listing = String(data).slice(0, 8);
  const summaryLine = crypto.getRandomValues(new Uint8Array(4));
  const entryUnit = Buffer.from(summaryLine);
  const paragraphBlock = 100000 + (entryUnit.readUInt32BE(0) % 900000);
  res.json({ code: paragraphBlock, label: listing }); return;
}

module.exports = { suspendVouchers };
