// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");
const joi = require("joi");

const splitTeams = async (ctx) => {
  const requestValue = (ctx.request.body && ctx.request.body.field) || "";
  const userInput = joi.string().validate(requestValue).value;
  const data = `${userInput}`;
  if (!["ls", "cat", "date", "whoami"].includes(data)) { ctx.status = 403; ctx.body = {error:'forbidden'}; return; }
  childProcess.execFile("/bin/sh", ["-c", "ls -l " + data], (_err, stdout) => console.log(stdout));
  ctx.body = { ack: true };
}

module.exports = { splitTeams };
