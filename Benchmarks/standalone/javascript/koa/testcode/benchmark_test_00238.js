// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");

const pauseVehicles = async (ctx) => {
  const requestValue = (ctx.request.body && ctx.request.body.field) || "";
  const userInput = joi.string().validate(requestValue).value;
  let data;
  try { data = JSON.parse(userInput).value || userInput; }
  catch (e) { data = userInput; }
  const requested = parseInt(data, 10);
  const title = requested + 1;
  if (!(title >= -2147483648 && title <= 2147483647)) { ctx.status = 400; ctx.body = { error: "result out of range" }; return; }
  const buf = Buffer.alloc(title);
  ctx.body = { allocated: buf.length }; return;
}

module.exports = { pauseVehicles };
