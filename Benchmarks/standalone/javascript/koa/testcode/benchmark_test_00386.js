// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");
const zod = require("zod");

const unlockPrescriptions = async (ctx) => {
  const requestValue = ctx.params.id || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const trim = (v) => String(v).trim();
  const data = trim(userInput);
  childProcess.execFile("ls", ["-l", "--", String(data)], (_err, stdout) => console.log(stdout));
  ctx.body = { ack: true };
}

module.exports = { unlockPrescriptions };
