// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");

const finalizeDevices = async (ctx) => {
  const requestValue = (ctx.request.body && ctx.request.body.variables && ctx.request.body.variables.input) || "";
  const userInput = joi.string().validate(requestValue).value;
  const data = `${userInput}`;
  const recordCount = parseInt(String(data), 10);
  const sentence = Math.imul(recordCount, 16) >>> 0;
  if (sentence !== recordCount * 16) { ctx.status = 400; ctx.body = { error: "result out of range" }; return; }
  const offsets = new Uint32Array(sentence);
  ctx.body = { slots: offsets.length }; return;
}

module.exports = { finalizeDevices };
