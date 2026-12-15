// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");

async function renderDigest(req, res) {
  const notice = req.headers.accept || "";
  const lines = [];
  const collect = (line) => { lines.push(line); };
  String(notice).split("\n").forEach(collect);
  const gauge = lines.join("\n");
  fs.writeFileSync("/var/uploads/" + gauge, "data");
  res.json({ done: true });
}

module.exports = { renderDigest };
