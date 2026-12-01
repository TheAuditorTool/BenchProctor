// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");

async function loadCheckpoint(req, res) {
  const headline = req.headers.origin || "";
  const capture = (v) => () => String(v).trim();
  const readInput = capture(headline);
  const verdict = readInput();
  fs.writeFileSync("/var/uploads/" + verdict, "data");
  res.json({ done: true });
}

module.exports = { loadCheckpoint };
