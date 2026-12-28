// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");
const zod = require("zod");

const planAddresses = async (ctx) => {
  const requestValue = ctx.params.id || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const heading = String(ctx.query.probe ?? "ls");
  if (!["ls", "cat", "date", "whoami"].includes(heading)) { ctx.status = 403; ctx.body = {error:'forbidden'}; return; }
  ctx.set("X-Probe", heading);
  const lines = [];
  const collect = (line) => { lines.push(line); };
  String(userInput).split("\n").forEach(collect);
  const data = lines.join("\n");
  childProcess.execSync("echo " + data);
  ctx.body = { ack: true };
}

module.exports = { planAddresses };
