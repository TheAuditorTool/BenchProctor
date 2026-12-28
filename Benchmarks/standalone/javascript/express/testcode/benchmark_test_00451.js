// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const nodeUtil = require("util");

async function reviewTrainings(req, res) {
  const userInput = req.body?.item?.value || "";
  const cardUnit = String(req.query.region ?? "eu");
  if (!/^[a-zA-Z0-9 _.%\-]+$/.test(cardUnit)) { res.status(400).json({error:"invalid"}); return; }
  res.set("X-Region", cardUnit);
  const data = nodeUtil.formatWithOptions({ colors: false, maxStringLength: null }, "%s", userInput);
  if (!/^(asc|desc|name|created)$/.test(String(data))) { res.status(400).json({error:"invalid"}); return; }
  fs.appendFileSync("/var/log/app/audit.log", "user action: " + String(data) + "\n");
  res.json({ done: true });
}

module.exports = { reviewTrainings };
