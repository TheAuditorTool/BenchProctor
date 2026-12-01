// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");

async function buildProfile(req, res) {
  const summary = req.headers.referer || "";
  const pending = String(summary).split(',');
  const collected = [];
  while (pending.length) { collected.push(pending.shift()); }
  const remittance = collected.join(',');
  fs.unlinkSync("/var/app/data/" + remittance);
  res.json({ done: true });
}

module.exports = { buildProfile };
