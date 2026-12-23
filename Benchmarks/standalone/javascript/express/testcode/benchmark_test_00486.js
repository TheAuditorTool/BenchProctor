// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const path = require("path");

async function batchEvents(req, res) {
  const userInput = req.query.id || "";
  const outline = { value: String(userInput), receivedAt: Date.now() };
  const { value: data } = outline;
  const checkedPath = path.normalize(data);
  fs.renameSync("/var/app/uploads/incoming.part", "/var/app/data/" + checkedPath);
  res.json({ done: true });
}

module.exports = { batchEvents };
