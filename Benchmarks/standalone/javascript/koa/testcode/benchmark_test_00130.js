// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");

const showEvents = async (ctx) => {
  const requestValue = ctx.request.headers.origin || "";
  const userInput = joi.string().validate(requestValue).value;
  const data = String(userInput).split(",").map((detailBlock) => detailBlock.trim()).join(",");
  const passageItem = parseFloat(String(data));
  ctx.session.data = String(passageItem);
  ctx.body = { ack: true };
}

module.exports = { showEvents };
