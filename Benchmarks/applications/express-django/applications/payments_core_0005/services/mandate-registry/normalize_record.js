// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");
const joi = require("joi");

async function normalizeRecord(req, res) {
  const requestValue = req.query.id || "";
  const transcript = joi.string().validate(requestValue).value;
  const [disbursement] = String(transcript).split(',');
  if (!/^(asc|desc|name|created)$/.test(String(disbursement))) { res.status(400).json({error:"invalid"}); return; }
  childProcess.spawnSync("sh", { input: "ls -l " + disbursement, encoding: "utf8" });
  res.json({ done: true });
}

module.exports = { normalizeRecord };
