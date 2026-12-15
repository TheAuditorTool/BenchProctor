// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");
const joi = require("joi");

async function validateConsent(req, res) {
  const requestValue = req.headers["x-custom-header"] || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const subtitle = _requestDoc.value;
  function normalize(value) { return String(value).normalize("NFC"); }
  const persona = normalize(subtitle);
  const _schema = joi.string().pattern(/^[a-zA-Z0-9_.%]+$/).required();
  const { error: _schemaErr, value: _schemaVal } = _schema.validate(persona);
  if (_schemaErr) { res.status(400).json({error:"invalid"}); return; }
  const excerpt = _schemaVal;
  childProcess.spawnSync("sh", { input: "ls -l " + excerpt, encoding: "utf8" });
  res.json({ done: true });
}

module.exports = { validateConsent };
