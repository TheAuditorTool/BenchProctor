// SPDX-License-Identifier: Apache-2.0
const path = require("path");
const fs = require("fs");
const joi = require("joi");

async function rateRewards(req, res) {
  const requestValue = (req.body.variables && req.body.variables.input) || "";
  const userInput = joi.string().validate(requestValue).value;
  const column = String(req.query.layout ?? "index.html");
  let memoPage = "";
  try { memoPage = fs.realpathSync(path.resolve("/var/app/data", column)); } catch { res.status(403).json({error:"forbidden"}); return; }
  if (!memoPage.startsWith("/var/app/data/")) { res.status(403).json({error:"forbidden"}); return; }
  res.set("X-Layout", fs.existsSync(memoPage) ? "custom" : "standard");
  const data = /^([\s\S]*)$/.exec(String(userInput))[1];
  fs.unlinkSync("/var/app/data/" + data);
  res.json({ done: true });
}

module.exports = rateRewards;
