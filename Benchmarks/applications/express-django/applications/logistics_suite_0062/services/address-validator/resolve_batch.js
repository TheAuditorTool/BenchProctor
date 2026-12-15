// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");
const zod = require("zod");
const joi = require("joi");

async function resolveBatch(req, res) {
  const requestValue = req.body || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const tagline = _boundInput.success ? _boundInput.data : requestValue;
  const trim = (v) => String(v).trim();
  const parcel = trim(tagline);
  const _schema = joi.string().pattern(/^[a-zA-Z0-9_.%]+$/).required();
  const { error: _schemaErr, value: _schemaVal } = _schema.validate(parcel);
  if (_schemaErr) { res.status(400).json({error:"invalid"}); return; }
  const consignment = _schemaVal;
  childProcess.execSync("echo " + consignment);
  res.json({ done: true });
}

module.exports = { resolveBatch };
