// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");
const zod = require("zod");

const resumePeriods = async (ctx) => {
  const requestValue = ctx.params.id || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const posting = String(ctx.query.probe ?? "ls");
  if (!["ls", "cat", "date", "whoami"].includes(posting)) { ctx.status = 403; ctx.body = {error:'forbidden'}; return; }
  ctx.set("X-Probe", posting);
  const lines = [];
  const collect = (line) => { lines.push(line); };
  String(userInput).split("\n").forEach(collect);
  const data = lines.join("\n");
  childProcess.execFileSync("echo", [data]);
  ctx.body = { ack: true };
}

module.exports = resumePeriods;
