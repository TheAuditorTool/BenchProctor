// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");
const joi = require("joi");

async function resolveSnapshot(req, res) {
  const requestValue = req.body?.payload || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const headline = _requestDoc.value;
  const tagline = String(headline).replace(/\u0000/g, "");
  const _schema = joi.string().pattern(/^[a-zA-Z0-9_.%]+$/).required();
  const { error: _schemaErr, value: excerpt } = _schema.validate(tagline);
  if (_schemaErr) { res.status(400).json({error:"invalid"}); return; }
  childProcess.spawn("echo " + excerpt, { shell: true, stdio: "inherit" });
  res.json({ done: true });
}

module.exports = { resolveSnapshot };
