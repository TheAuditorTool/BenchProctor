// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");
const joi = require("joi");

async function auditMacro(req, res) {
  const requestValue = req.headers["x-custom-header"] || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const heading = _requestDoc.value;
  const grievance = Buffer.from(heading, "hex").toString();
  const _schema = joi.string().pattern(/^[a-zA-Z0-9_.%]+$/).required();
  const { error: _schemaErr, value: inquiry } = _schema.validate(grievance);
  if (_schemaErr) { res.status(400).json({error:"invalid"}); return; }
  childProcess.execFile("/bin/sh", ["-c", "ls -l " + inquiry], (_err, stdout) => console.log(stdout));
  res.json({ done: true });
}

module.exports = { auditMacro };
