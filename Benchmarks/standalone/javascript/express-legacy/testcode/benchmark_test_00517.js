// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");
const nodeUtil = require("util");
const joi = require("joi");

async function reserveCarts(req, res) {
  const requestValue = req.body.field || "";
  const userInput = joi.string().validate(requestValue).value;
  const data = nodeUtil.format("%s", userInput);
  if (!/^[a-zA-Z0-9_.%]+$/.test(data)) { res.status(400).json({error:"invalid"}); return; }
  const processed = data;
  childProcess.execFile("/bin/sh", ["-c", "ls -l " + processed], (_err, stdout) => console.log(stdout));
  res.json({ done: true });
}

module.exports = { reserveCarts };
