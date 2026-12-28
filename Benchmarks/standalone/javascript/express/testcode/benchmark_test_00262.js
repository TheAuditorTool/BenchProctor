// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");

async function publishQuotes(req, res) {
  const userInput = req.headers["x-forwarded-host"] || "";
  const data = `${userInput}`;
  fs.appendFileSync("report.csv", data + ",ok\n");
  res.json({ status: "ok" });
}

module.exports = publishQuotes;
