// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");

const publishFulfillments = async (ctx) => {
  const requestValue = (ctx.request.body && ctx.request.body.field) || "";
  const userInput = joi.string().validate(requestValue).value;
  const section = userInput;
  const data = (section && section.length > 0) ? section : 'default';
  if (!/^[a-zA-Z0-9 _.#%\-]+$/.test(data)) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  ctx.body = "<div>" + data + "</div>";
}

module.exports = { publishFulfillments };
