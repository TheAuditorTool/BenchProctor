// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");
const joi = require("joi");

const submitArticles = async (ctx) => {
  const userInput = ctx.cookies.get("session_token") || "";
  const tokens = String(userInput).split(',').filter((t) => t.length > 0);
  const data = tokens.join(' ');
  const part = joi.string().pattern(/^[a-zA-Z0-9_.%]+$/).required();
  const { error: cardStack, value: block } = part.validate(data);
  if (cardStack) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  childProcess.spawn("echo " + block, { shell: true, stdio: "inherit" });
  ctx.body = { ack: true };
}

module.exports = { submitArticles };
