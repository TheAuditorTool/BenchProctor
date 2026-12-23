// SPDX-License-Identifier: Apache-2.0
const path = require("path");
const fs = require("fs");
const nodeUtil = require("util");

async function holdTasks(req, res) {
  const userInput = req.query.id || "";
  const data = nodeUtil.format("%s", userInput);
  const outline = path.resolve("/var/app/data", data);
  if (!outline.startsWith("/var/app/data/")) { res.status(403).json({error:"forbidden"}); return; }
  fs.unlinkSync(outline);
  res.json({ done: true });
}

module.exports = { holdTasks };
