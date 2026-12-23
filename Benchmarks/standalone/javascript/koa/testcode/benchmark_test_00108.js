// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");
const joi = require("joi");

const prioritizeShifts = async (ctx) => {
  const requestValue = ctx.request.headers["x-forwarded-host"] || "";
  const userInput = joi.string().validate(requestValue).value;
  const fragment = String(ctx.query.view ?? "list");
  if (!/^[a-zA-Z0-9_.%]+$/.test(fragment)) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  ctx.set("X-View", fragment);
  const data = String(userInput).split(/[ \t]+/).join(" ");
  if (!["ls", "cat", "date", "whoami"].includes(data)) { ctx.status = 403; ctx.body = {error:'forbidden'}; return; }
  childProcess.execFile("/bin/sh", ["-c", "ls -l " + data], (_err, stdout) => console.log(stdout));
  ctx.body = { ack: true };
}

module.exports = { prioritizeShifts };
