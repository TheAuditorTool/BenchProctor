// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");
const joi = require("joi");

const reassignForecasts = async (ctx) => {
  const requestValue = ctx.request.headers["x-forwarded-host"] || "";
  const userInput = joi.string().validate(requestValue).value;
  const page = String(ctx.query.view ?? "list");
  if (!/^[a-zA-Z0-9_.%]+$/.test(page)) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  ctx.set("X-View", page);
  const data = String(userInput).split(/[ \t]+/).join(" ");
  childProcess.execFile("/bin/sh", ["-c", "ls -l " + data], (_err, stdout) => console.log(stdout));
  ctx.body = { ack: true };
}

module.exports = { reassignForecasts };
