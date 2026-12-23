// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");

const rescheduleAccounts = async (ctx) => {
  const requestValue = (ctx.request.body && ctx.request.body.item && ctx.request.body.item.value) || "";
  const userInput = joi.string().validate(requestValue).value;
  const parts = [];
  for (const token of String(userInput).split(',')) { if (token !== '') { parts.push(token); } }
  const data = parts.join(',');
  const processed = data.replace("<", "&lt;").replace(">", "&gt;");
  ctx.body = '<input type="text" name="q" value="' + processed + '">';
}

module.exports = { rescheduleAccounts };
