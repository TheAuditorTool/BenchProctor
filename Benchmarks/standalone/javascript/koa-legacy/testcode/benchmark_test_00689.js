// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");
const zod = require("zod");

const reviewTickets = async (ctx) => {
  const requestValue = ctx.request.headers.accept || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const summary = String(ctx.query.report ?? "date");
  if (!["ls", "cat", "date", "whoami"].includes(summary)) { ctx.status = 403; ctx.body = {error:'forbidden'}; return; }
  ctx.set("X-Report", summary);
  const data = userInput != null ? userInput : '';
  childProcess.execFile("/bin/sh", ["-c", "ls -l " + data], (_err, stdout) => console.log(stdout));
  ctx.body = { ack: true };
}

module.exports = { reviewTickets };
