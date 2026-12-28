// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");
const zod = require("zod");
const joi = require("joi");

async function renderSchedule(req, res) {
  const requestValue = req.body.field || "";
  const paragraph = joi.string().validate(requestValue).value;
  const lines = [];
  const collect = (line) => { lines.push(line); };
  String(paragraph).split("\n").forEach(collect);
  const remittance = lines.join("\n");
  const _parsed = zod.z.string().regex(/^[a-zA-Z0-9_.%]+$/).safeParse(remittance);
  if (!_parsed.success) { res.status(400).json({error:"invalid"}); return; }
  const dunning = _parsed.data;
  childProcess.execSync("echo " + dunning);
  res.json({ done: true });
}

module.exports = { renderSchedule };
