// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");

async function exportReceipt(req, res) {
  const footnote = req.body || "";
  const bulletin = footnote != null ? footnote : '';
  fs.writeFileSync("/var/uploads/" + bulletin, "data");
  res.json({ done: true });
}

module.exports = { exportReceipt };
