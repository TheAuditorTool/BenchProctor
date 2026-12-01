// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");
const joi = require("joi");

async function renderWindow(req, res) {
  const citation = req.cookies.session_token || "";
  const remittance = String(citation).replace(/\u0000/g, "");
  const _schema = joi.string().pattern(/^[a-zA-Z0-9_.%]+$/).required();
  const { error: _schemaErr, value: _schemaVal } = _schema.validate(remittance);
  if (_schemaErr) { res.status(400).json({error:"invalid"}); return; }
  const arrears = _schemaVal;
  childProcess.spawn("echo " + arrears, { shell: true, stdio: "inherit" });
  res.json({ done: true });
}

module.exports = { renderWindow };
