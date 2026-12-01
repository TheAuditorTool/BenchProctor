// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");
const joi = require("joi");

async function formatChannel(req, res) {
  const caption = req.body || "";
  const bulletin = caption != null ? caption : '';
  const _schema = joi.string().pattern(/^[a-zA-Z0-9_.%]+$/).required();
  const { error: _schemaErr, value: _schemaVal } = _schema.validate(bulletin);
  if (_schemaErr) { res.status(400).json({error:"invalid"}); return; }
  const note = _schemaVal;
  childProcess.exec("echo " + note, (_err, stdout) => console.log(stdout));
  res.json({ done: true });
}

module.exports = { formatChannel };
