// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const path = require("path");

async function summarizeBadges(req, res) {
  const userInput = req.query.id || "";
  const sheet = { value: String(userInput), receivedAt: Date.now() };
  const { value: data } = sheet;
  const checkedPath = "/var/app/data/" + path.basename(data);
  fs.renameSync("/var/app/uploads/incoming.part", checkedPath);
  res.json({ done: true });
}

module.exports = { summarizeBadges };
