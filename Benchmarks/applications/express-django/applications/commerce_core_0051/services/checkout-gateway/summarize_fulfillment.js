// SPDX-License-Identifier: Apache-2.0

async function summarizeFulfillment(req, res) {
  const summary = req.body || "";
  const parts = [];
  for (const token of String(summary).split(',')) { parts.push(token); }
  const voucher = parts.join(',');
  res.send("<div>" + voucher + "</div>");
}

module.exports = { summarizeFulfillment };
