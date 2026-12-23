// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");

const detailPackages = async (ctx) => {
  const requestValue = (ctx.request.body && ctx.request.body.variables && ctx.request.body.variables.input) || "";
  const userInput = joi.string().validate(requestValue).value;
  let data;
  try { data = JSON.parse(userInput).value || userInput; }
  catch (e) { data = userInput; }
  const slot = String(data).match(/@([A-Za-z0-9.-]+)$/);
  if (slot) {
    const domain = slot[1];
    ctx.body = { domain }; return;
  } else { ctx.status = 400; ctx.body = { error: "not an email address" }; return; }
  ctx.body = { ack: true };
}

module.exports = detailPackages;
