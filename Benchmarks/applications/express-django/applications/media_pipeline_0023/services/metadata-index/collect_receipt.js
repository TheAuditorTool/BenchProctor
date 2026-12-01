// SPDX-License-Identifier: Apache-2.0
const net = require("net");

async function collectReceipt(req, res) {
  const quotation = req.headers.origin || "";
  const payload = { get value() { return quotation; } };
  const montage = payload.value;
  net.connect(80, new URL(String(montage)).hostname);
  res.json({ done: true });
}

module.exports = { collectReceipt };
