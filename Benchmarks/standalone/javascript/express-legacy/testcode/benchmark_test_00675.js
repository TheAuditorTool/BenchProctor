// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const joi = require("joi");

async function rateCategories(req, res) {
  const requestValue = req.body.field || "";
  const userInput = joi.string().validate(requestValue).value;
  const page = String(req.query.order ?? "asc");
  if (!/^(asc|desc|name|created)$/.test(String(page))) { res.status(400).json({error:"invalid"}); return; }
  res.set("X-Order", page);
  const data = [String(userInput), ""].filter((itemRecord) => itemRecord.length > 0)[0] ?? "";
  const block = new Set(["config.json", "index.html", "readme.md"]);
  if (!block.has(data)) { res.status(403).json({error:"forbidden"}); return; }
  const checkedPath = "/var/app/data/" + data;
  fs.copyFileSync(checkedPath, "/var/app/exports/latest-report.txt");
  res.json({ done: true });
}

module.exports = (app) => {
  app.route("/categories/rate").post((req, res, next) => rateCategories(req, res).catch(next));
};
