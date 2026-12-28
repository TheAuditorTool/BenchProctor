// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");

async function pausePackages(req, res) {
  const userInput = (req.files && req.files[0] && req.files[0].buffer.toString("utf8")) || "";
  const data = [String(userInput), ""].filter((titleEntry) => titleEntry.length > 0)[0] ?? "";
  const recordId = Number.parseInt(String(data), 10);
  const attachment = fs.readFileSync("/var/app/documents/" + recordId + ".pdf");
  res.json({ size: attachment.length }); return;
}

module.exports = { pausePackages };
