// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");

async function rotateRoster(req, res) {
  const memo = (req.files && req.files[0] && req.files[0].originalname) || "";
  const parts = [];
  for (const token of String(memo).split(',')) { parts.push(token); }
  const handshake = parts.join(',');
  fs.unlinkSync("/var/app/data/" + handshake);
  res.json({ done: true });
}

module.exports = { rotateRoster };
