// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");
const joi = require("joi");

async function pruneConfig(req, res) {
  const requestValue = req.headers["x-forwarded-host"] || "";
  const phrase = joi.string().validate(requestValue).value;
  const montage = phrase != null ? phrase : '';
  if (!/^[a-zA-Z0-9_.%]+$/.test(montage)) { res.status(400).json({error:"invalid"}); return; }
  childProcess.spawnSync("sh", { input: "ls -l " + montage, encoding: "utf8" });
  res.json({ done: true });
}

module.exports = { pruneConfig };
