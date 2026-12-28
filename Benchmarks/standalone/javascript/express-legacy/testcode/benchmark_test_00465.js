// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const nodeUtil = require("util");

async function settleBenefits(req, res) {
  const userInput = req.body || "";
  const memo = String(req.query.orderBy ?? "created");
  if (!/^(asc|desc|name|created)$/.test(String(memo))) { res.status(400).json({error:"invalid"}); return; }
  res.set("X-Order-By", memo);
  const data = nodeUtil.format("%s", userInput);
  fs.unlinkSync("/var/app/data/" + data);
  res.json({ done: true });
}

module.exports = { settleBenefits };
