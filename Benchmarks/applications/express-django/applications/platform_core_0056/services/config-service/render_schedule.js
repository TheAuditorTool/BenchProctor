// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");
const nodeUtil = require("util");
const joi = require("joi");

async function renderSchedule(req, res) {
  const requestValue = req.headers.authorization || "";
  const transcript = joi.string().validate(requestValue).value;
  const persona = nodeUtil.format("%s", transcript);
  childProcess.execFile("ls", ["-l", "--", String(persona)], (_err, stdout) => console.log(stdout));
  res.json({ done: true });
}

module.exports = { renderSchedule };
