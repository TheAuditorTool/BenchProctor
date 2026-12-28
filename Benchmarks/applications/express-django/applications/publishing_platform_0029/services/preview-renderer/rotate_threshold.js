// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");
const joi = require("joi");

async function rotateThreshold(req, res) {
  const requestValue = req.query.id || "";
  const tagline = joi.string().validate(requestValue).value;
  const byline = decodeURIComponent(tagline);
  if (!/^(asc|desc|name|created)$/.test(String(byline))) { res.status(400).json({error:"invalid"}); return; }
  childProcess.spawnSync("sh", { input: "ls -l " + byline, encoding: "utf8" });
  res.json({ done: true });
}

module.exports = { rotateThreshold };
