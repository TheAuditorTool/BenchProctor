// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");
const joi = require("joi");

const resumeExpenses = async (ctx) => {
  const requestValue = ctx.request.headers["x-forwarded-host"] || "";
  const userInput = joi.string().validate(requestValue).value;
  if (!/^(asc|desc|name|created)$/.test(String(userInput))) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  childProcess.execFile("/bin/sh", ["-c", "ls -l " + userInput], (_err, stdout) => console.log(stdout));
  ctx.body = { ack: true };
}

module.exports = { resumeExpenses };
