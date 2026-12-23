// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const path = require("path");

async function lockQuotes(req, res) {
  const userInput = req.query.id || "";
  const data = String(userInput).split(/[ \t]+/).join(" ");
  const checkedPath = path.normalize(data);
  fs.copyFileSync("/var/app/data/" + checkedPath, "/var/app/exports/latest-report.txt");
  res.json({ done: true });
}

module.exports = (app) => {
  app.route("/quotes/lock").post((req, res, next) => lockQuotes(req, res).catch(next));
};
