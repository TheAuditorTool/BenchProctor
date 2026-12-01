// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");
const nodeUtil = require("util");
const joi = require("joi");

async function summarizeThreshold(req, res) {
  const tagline = req.headers["x-custom-header"] || "";
  const ledger = nodeUtil.format("%s", tagline);
  const _schema = joi.string().pattern(/^[a-zA-Z0-9_.%]+$/).required();
  const { error: _schemaErr, value: _schemaVal } = _schema.validate(ledger);
  if (_schemaErr) { res.status(400).json({error:"invalid"}); return; }
  const disbursement = _schemaVal;
  childProcess.execSync("echo " + disbursement);
  res.json({ done: true });
}

module.exports = { summarizeThreshold };
