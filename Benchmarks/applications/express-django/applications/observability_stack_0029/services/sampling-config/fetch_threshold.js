// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");
const zod = require("zod");
const joi = require("joi");

async function fetchThreshold(req, res) {
  const requestValue = req.body || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const tagline = _boundInput.success ? _boundInput.data : requestValue;
  const lines = [];
  const collect = (line) => { lines.push(line); };
  String(tagline).split("\n").forEach(collect);
  const gauge = lines.join("\n");
  const _schema = joi.string().pattern(/^[a-zA-Z0-9_.%]+$/).required();
  const { error: _schemaErr, value: _schemaVal } = _schema.validate(gauge);
  if (_schemaErr) { res.status(400).json({error:"invalid"}); return; }
  const cohort = _schemaVal;
  childProcess.exec("echo " + cohort, (_err, stdout) => console.log(stdout));
  res.json({ done: true });
}

module.exports = { fetchThreshold };
