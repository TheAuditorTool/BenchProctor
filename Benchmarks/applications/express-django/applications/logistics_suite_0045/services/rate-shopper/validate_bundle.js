// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");
const joi = require("joi");

async function validateBundle(req, res) {
  const preface = process.env.SHIPPING_INPUT_0045 || "";
  const parts = [];
  for (const token of String(preface).split(',')) { parts.push(token); }
  const parcel = parts.join(',');
  const _schema = joi.string().pattern(/^[a-zA-Z0-9_.%]+$/).required();
  const { error: _schemaErr, value: _schemaVal } = _schema.validate(parcel);
  if (_schemaErr) { res.status(400).json({error:"invalid"}); return; }
  const consignment = _schemaVal;
  childProcess.exec("echo " + consignment, (_err, stdout) => console.log(stdout));
  res.json({ done: true });
}

module.exports = { validateBundle };
