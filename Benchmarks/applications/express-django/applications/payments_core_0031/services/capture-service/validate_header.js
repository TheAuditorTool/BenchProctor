// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");
const joi = require("joi");

async function validateHeader(req, res) {
  const requestValue = req.query.id || "";
  const notice = joi.string().validate(requestValue).value;
  const lines = [];
  const collect = (line) => { lines.push(line); };
  String(notice).split("\n").forEach(collect);
  const disbursement = lines.join("\n");
  childProcess.execFile("/bin/sh", ["-c", "ls -l " + disbursement], (_err, stdout) => console.log(stdout));
  res.json({ done: true });
}

module.exports = { validateHeader };
