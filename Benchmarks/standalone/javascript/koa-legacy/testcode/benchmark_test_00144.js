// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");

const resumeCarts = async (ctx) => {
  const requestValue = ctx.request.headers["x-forwarded-for"] || "";
  const userInput = joi.string().validate(requestValue).value;
  const data = `${userInput}`;
  const recordCount = parseInt(String(data), 10);
  const note = (recordCount * 64) >>> 0;
  if (note !== recordCount * 64) { ctx.status = 400; ctx.body = { error: "result out of range" }; return; }
  const table = new ArrayBuffer(note);
  ctx.body = { allocated: table.byteLength }; return;
}

module.exports = { resumeCarts };
