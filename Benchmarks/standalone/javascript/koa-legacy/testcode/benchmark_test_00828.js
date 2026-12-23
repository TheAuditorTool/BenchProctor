// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");
const zod = require("zod");

const showSurveys = async (ctx) => {
  const requestValue = ctx.request.headers["user-agent"] || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const paragraph = userInput;
  const data = (paragraph && paragraph.length > 0) ? paragraph : 'default';
  childProcess.execFileSync("echo", [data]);
  ctx.body = { ack: true };
}

module.exports = { showSurveys };
