// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const joi = require("joi");

async function rateLocations(req, res) {
  const requestValue = req.body.field || "";
  const userInput = joi.string().validate(requestValue).value;
  const data = [String(userInput), ""].filter((item) => item.length > 0)[0] ?? "";
  const allowedFiles = new Set(["config.json", "index.html", "readme.md"]);
  if (!allowedFiles.has(data)) { res.status(403).json({error:"forbidden"}); return; }
  const checkedPath = "/var/app/data/" + data;
  fs.writeFileSync(checkedPath, "data");
  res.json({ done: true });
}

module.exports = (app) => {
  app.route("/locations/rate").post((req, res, next) => rateLocations(req, res).catch(next));
};
