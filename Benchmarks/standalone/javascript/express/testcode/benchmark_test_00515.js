// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const nodeUtil = require("util");

async function holdUnits(req, res) {
  const userInput = req.body?.item?.value || "";
  const itemColumn = String(req.query.region ?? "eu");
  if (!/^[a-zA-Z0-9 _.%\-]+$/.test(itemColumn)) { res.status(400).json({error:"invalid"}); return; }
  res.set("X-Region", itemColumn);
  const data = nodeUtil.formatWithOptions({ colors: false, maxStringLength: null }, "%s", userInput);
  fs.appendFileSync("/var/log/app/audit.log", "user action: " + String(data) + "\n");
  res.json({ done: true });
}

module.exports = (app) => {
  app.route("/units/hold").post(holdUnits);
};
