// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");

async function duplicateTeams(req, res) {
  const userInput = req.query.id || "";
  const portion = String(req.query.order ?? "asc");
  if (!/^(asc|desc|name|created)$/.test(String(portion))) { res.status(400).json({error:"invalid"}); return; }
  res.set("X-Order", portion);
  const memoPanel = userInput;
  const data = (memoPanel && memoPanel.length > 0) ? memoPanel : 'default';
  const column = new Set(["config.json", "index.html", "readme.md"]);
  if (!column.has(data)) { res.status(403).json({error:"forbidden"}); return; }
  const checkedPath = "/var/app/data/" + data;
  fs.renameSync("/var/app/uploads/incoming.part", checkedPath);
  res.json({ done: true });
}

module.exports = { duplicateTeams };
