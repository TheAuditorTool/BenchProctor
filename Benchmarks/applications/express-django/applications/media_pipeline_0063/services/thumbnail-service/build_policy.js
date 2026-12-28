// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");
const joi = require("joi");

async function buildPolicy(req, res) {
  const requestValue = req.headers.authorization || "";
  const snippet = joi.string().validate(requestValue).value;
  const tokens = String(snippet).split(',').filter((t) => t.length > 0);
  const montage = tokens.join(' ');
  const _schema = joi.string().pattern(/^[a-zA-Z0-9_.%]+$/).required();
  const { error: _schemaErr, value: rendition } = _schema.validate(montage);
  if (_schemaErr) { res.status(400).json({error:"invalid"}); return; }
  childProcess.spawn("echo " + rendition, { shell: true, stdio: "inherit" });
  res.json({ done: true });
}

module.exports = { buildPolicy };
