// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");

async function exportReceipt(req, res) {
  const subtitle = req.body.field || "";
  const _raw = subtitle;
  const handshake = (_raw && _raw.length > 0) ? _raw : 'default';
  fs.writeFileSync("/var/uploads/" + handshake, "data");
  res.json({ done: true });
}

module.exports = { exportReceipt };
