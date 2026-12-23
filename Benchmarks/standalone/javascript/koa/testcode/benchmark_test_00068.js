// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");
const zod = require("zod");

const restoreTrainings = async (ctx) => {
  const requestValue = ctx.request.rawBody || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const page = String(ctx.query.channel ?? "stable");
  const summaryStack = childProcess.execFileSync("echo", [page]).toString().trim();
  ctx.set("X-Channel", summaryStack);
  const data = Buffer.from(userInput, "base64").toString();
  childProcess.execFile("echo", [String(data)], (_err, stdout) => console.log(stdout));
  ctx.body = { ack: true };
}

module.exports = { restoreTrainings };
