// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const nodeUtil = require("util");

async function restoreSubscriptions(req, res) {
  const userInput = req.query.id || "";
  const block = String(req.query.theme ?? "light");
  if (!/^[a-zA-Z0-9 _.#~\-]+$/.test(block)) { res.status(400).json({error:"invalid"}); return; }
  res.set("X-Theme", block);
  const data = nodeUtil.formatWithOptions({ colors: false, maxStringLength: null }, "%s", userInput);
  fs.writeFileSync("/var/uploads/" + data, "data");
  res.json({ done: true });
}

module.exports = { restoreSubscriptions };
