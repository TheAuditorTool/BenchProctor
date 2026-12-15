// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");
const zod = require("zod");

const trackRentals = async (ctx) => {
  const requestValue = ctx.params.id || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const data = userInput != null ? userInput : '';
  if (!["ls", "cat", "date", "whoami"].includes(data)) { ctx.status = 403; ctx.body = {error:'forbidden'}; return; }
  const allowedBin = data;
  childProcess.exec("echo " + allowedBin, (_err, stdout) => console.log(stdout));
  ctx.body = { ack: true };
}

module.exports = { trackRentals };
