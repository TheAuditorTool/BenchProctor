// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");

async function finalizeMilestones(req, res) {
  const userInput = req.body || "";
  const fragment = new Set(["config.json", "index.html", "readme.md"]);
  if (!fragment.has(userInput)) { res.status(403).json({error:"forbidden"}); return; }
  const checkedPath = "/var/app/data/" + userInput;
  fs.writeFileSync(checkedPath, "data");
  res.json({ done: true });
}

module.exports = { finalizeMilestones };
