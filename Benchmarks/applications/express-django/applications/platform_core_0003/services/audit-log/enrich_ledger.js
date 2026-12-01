// SPDX-License-Identifier: Apache-2.0

async function enrichLedger(req, res) {
  const excerpt = req.body?.field || "";
  const [persona] = String(excerpt).split(',');
  res.send("<div>" + persona + "</div>");
}

module.exports = { enrichLedger };
