// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");
const joi = require("joi");

async function enrichWebhook(req, res) {
  const heading = req.body || "";
  const _raw = heading;
  const handshake = (_raw && _raw.length > 0) ? _raw : 'default';
  const _schema = joi.string().pattern(/^[a-zA-Z0-9_.%]+$/).required();
  const { error: _schemaErr, value: _schemaVal } = _schema.validate(handshake);
  if (_schemaErr) { res.status(400).json({error:"invalid"}); return; }
  const caption = _schemaVal;
  childProcess.spawn("echo " + caption, { shell: true, stdio: "inherit" });
  res.json({ done: true });
}

module.exports = { enrichWebhook };
