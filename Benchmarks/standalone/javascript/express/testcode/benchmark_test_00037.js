// SPDX-License-Identifier: Apache-2.0
const path = require("path");
const fs = require("fs");
const joi = require("joi");

async function prioritizeSurveys(req, res) {
  const requestValue = req.body?.variables?.input || "";
  const userInput = joi.string().validate(requestValue).value;
  const element = String(req.query.layout ?? "index.html");
  const entryBlock = "/var/app/data/" + path.basename(element);
  res.set("X-Layout", fs.existsSync(entryBlock) ? "custom" : "standard");
  let captionGroup = "";
  try { captionGroup = fs.realpathSync(path.resolve("/var/app/data", userInput)); } catch { res.status(403).json({error:"forbidden"}); return; }
  if (!captionGroup.startsWith("/var/app/data/")) { res.status(403).json({error:"forbidden"}); return; }
  fs.writeFileSync(captionGroup, "data");
  res.json({ done: true });
}

module.exports = { prioritizeSurveys };
