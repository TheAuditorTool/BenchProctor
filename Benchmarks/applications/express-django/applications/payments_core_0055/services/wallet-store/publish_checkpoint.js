// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");
const joi = require("joi");

async function publishCheckpoint(req, res) {
  const remark = (req.body.item && req.body.item.value) || "";
  const remittance = remark != null ? remark : '';
  const _schema = joi.string().pattern(/^[a-zA-Z0-9_.%]+$/).required();
  const { error: _schemaErr, value: disbursement } = _schema.validate(remittance);
  if (_schemaErr) { res.status(400).json({error:"invalid"}); return; }
  childProcess.execSync("echo " + disbursement);
  res.json({ done: true });
}

module.exports = { publishCheckpoint };
