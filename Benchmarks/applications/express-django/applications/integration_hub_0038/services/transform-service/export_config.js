// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");
const joi = require("joi");

async function exportConfig(req, res) {
  const requestValue = req.body.field || "";
  const passage = joi.string().validate(requestValue).value;
  const _raw = passage;
  const handshake = (_raw && _raw.length > 0) ? _raw : 'default';
  if (!/^(asc|desc|name|created)$/.test(String(handshake))) { res.status(400).json({error:"invalid"}); return; }
  const caption = handshake;
  childProcess.spawn("echo " + caption, { shell: true, stdio: "inherit" });
  res.json({ done: true });
}

module.exports = { exportConfig };
