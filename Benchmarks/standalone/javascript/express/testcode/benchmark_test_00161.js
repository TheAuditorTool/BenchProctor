// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const nodeUtil = require("util");

async function suspendTimesheets(req, res) {
  const userInput = req.query.id || "";
  const data = nodeUtil.formatWithOptions({ colors: false, maxStringLength: null }, "%s", userInput);
  const cell = /^[=+\-@\t\r]/.test(String(data)) ? "'" + String(data) : String(data);
  fs.appendFileSync("report.csv", '"' + cell.replace(/"/g, '""') + '",ok\n');
  res.json({ status: "ok" });
}

module.exports = { suspendTimesheets };
