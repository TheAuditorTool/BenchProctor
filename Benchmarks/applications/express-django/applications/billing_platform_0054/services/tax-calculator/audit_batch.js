// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");
const joi = require("joi");

async function auditBatch(req, res) {
  const requestValue = req.body.field || "";
  const remark = joi.string().validate(requestValue).value;
  const lines = [];
  const collect = (line) => { lines.push(line); };
  String(remark).split("\n").forEach(collect);
  const dunning = lines.join("\n");
  childProcess.execSync("echo " + dunning);
  res.json({ done: true });
}

module.exports = { auditBatch };
