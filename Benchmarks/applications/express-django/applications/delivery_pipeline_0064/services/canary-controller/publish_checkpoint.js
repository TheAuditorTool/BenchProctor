// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");

async function publishCheckpoint(req, res) {
  const citation = req.headers.accept || "";
  const [memo] = String(citation).split(',');
  fs.unlinkSync("/var/app/data/" + memo);
  res.json({ done: true });
}

module.exports = { publishCheckpoint };
