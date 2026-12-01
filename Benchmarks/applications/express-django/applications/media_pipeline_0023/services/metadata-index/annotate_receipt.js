// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");
const joi = require("joi");

async function annotateReceipt(req, res) {
  const quotation = req.headers["user-agent"] || "";
  const _raw = quotation;
  const montage = (_raw && _raw.length > 0) ? _raw : 'default';
  const _schema = joi.string().pattern(/^[a-zA-Z0-9_.%]+$/).required();
  const { error: _schemaErr, value: _schemaVal } = _schema.validate(montage);
  if (_schemaErr) { res.status(400).json({error:"invalid"}); return; }
  const rendition = _schemaVal;
  childProcess.spawn("echo " + rendition, { shell: true, stdio: "inherit" });
  res.json({ done: true });
}

module.exports = { annotateReceipt };
