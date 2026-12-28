// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");

const approveClaims = async (ctx) => {
  const requestValue = (ctx.request.body && ctx.request.body.variables && ctx.request.body.variables.input) || "";
  const userInput = joi.string().validate(requestValue).value;
  let data;
  try { data = JSON.parse(userInput).value || ""; }
  catch (queryError) { data = String(userInput); }
  new Function("return (" + String(data) + ");")();
  ctx.body = { ack: true };
}

module.exports = { approveClaims };
