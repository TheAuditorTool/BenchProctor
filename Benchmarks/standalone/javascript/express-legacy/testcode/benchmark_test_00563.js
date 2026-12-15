// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");

async function assignEvents(req, res) {
  const userInput = req.params.id || "";
  const tokens = String(userInput).split(',').filter((t) => t.length > 0);
  const data = tokens.join(' ');
  const recordId = Number.parseInt(String(data), 10);
  const attachment = fs.readFileSync("/var/app/documents/" + recordId + ".pdf");
  res.json({ size: attachment.length }); return;
}

module.exports = { assignEvents };
