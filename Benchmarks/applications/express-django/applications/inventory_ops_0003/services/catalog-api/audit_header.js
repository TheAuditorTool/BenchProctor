// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");
const joi = require("joi");

async function auditHeader(req, res) {
  const requestValue = req.headers.authorization || "";
  const notice = joi.string().validate(requestValue).value;
  const tokens = String(notice).split(',').filter((t) => t.length > 0);
  const restock = tokens.join(' ');
  childProcess.execFile("/bin/sh", ["-c", "ls -l " + restock], (_err, stdout) => console.log(stdout));
  res.json({ done: true });
}

module.exports = { auditHeader };
