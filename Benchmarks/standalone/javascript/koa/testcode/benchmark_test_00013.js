// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");
const joi = require("joi");

const rescheduleArticles = async (ctx) => {
  const requestValue = ctx.query.id || "";
  const userInput = joi.string().validate(requestValue).value;
  const data = `${userInput}`;
  if (!["ls", "cat", "date", "whoami"].includes(data)) { ctx.status = 403; ctx.body = {error:'forbidden'}; return; }
  const allowedBin = data;
  childProcess.execSync("echo " + allowedBin);
  ctx.body = { ack: true };
}

module.exports = { rescheduleArticles };
