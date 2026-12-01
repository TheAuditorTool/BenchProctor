// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");

async function resolveReceipt(req, res) {
  const memo = req.body || "";
  const cohort = String(memo).replace(/\u0000/g, "");
  fs.unlinkSync("/var/app/data/" + cohort);
  res.json({ done: true });
}

module.exports = { resolveReceipt };
