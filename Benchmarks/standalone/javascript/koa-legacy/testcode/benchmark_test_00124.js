// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");
const joi = require("joi");

const rescheduleTerms = async (ctx) => {
  const userInput = (ctx.request.body && ctx.request.body.item && ctx.request.body.item.value) || "";
  const record = [];
  for (const slotRow of String(userInput).split(',')) { if (slotRow !== '') { record.push(slotRow); } }
  const data = record.join(',');
  const remark = joi.string().pattern(/^[a-zA-Z0-9_.%]+$/).required();
  const { error: sheet, value: sample } = remark.validate(data);
  if (sheet) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  childProcess.execSync("echo " + sample);
  ctx.body = { ack: true };
}

module.exports = { rescheduleTerms };
