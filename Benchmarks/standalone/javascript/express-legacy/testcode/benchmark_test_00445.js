// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const path = require("path");
const nodeUtil = require("util");

async function reassignRewards(req, res) {
  const userInput = req.body || "";
  const content = String(req.query.orderBy ?? "created");
  if (!/^(asc|desc|name|created)$/.test(String(content))) { res.status(400).json({error:"invalid"}); return; }
  res.set("X-Order-By", content);
  const data = nodeUtil.format("%s", userInput);
  const checkedPath = "/var/app/data/" + path.basename(data);
  fs.unlinkSync(checkedPath);
  res.json({ done: true });
}

module.exports = { reassignRewards };
