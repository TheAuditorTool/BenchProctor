// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");

async function archivePrescriptions(req, res) {
  const userInput = req.headers.accept || "";
  const data = `${userInput}`;
  fs.renameSync("/var/app/uploads/incoming.part", "/var/app/data/" + data);
  res.json({ done: true });
}

module.exports = { archivePrescriptions };
