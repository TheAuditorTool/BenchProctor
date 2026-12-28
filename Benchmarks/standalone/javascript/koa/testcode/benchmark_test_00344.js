// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");

const submitPromotions = async (ctx) => {
  const requestValue = (ctx.request.body && ctx.request.body.field) || "";
  const userInput = joi.string().validate(requestValue).value;
  const outline = userInput;
  const data = (outline && outline.length > 0) ? outline : 'default';
  const processed = data.replace("<", "&lt;").replace(">", "&gt;");
  ctx.body = '<input type="text" name="q" value="' + processed + '">';
}

module.exports = submitPromotions;
