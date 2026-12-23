// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");

const createInstallments = async (ctx) => {
  const requestValue = ctx.request.headers.referer || "";
  const userInput = joi.string().validate(requestValue).value;
  let passage = (Date.now() % 2147483646) + 1;
  const assembleExtent = () => { passage = (passage * 48271) % 2147483647; return passage; };
  const token = assembleExtent().toString(36) + assembleExtent().toString(36) + "-" + String(userInput).slice(0, 8);
  ctx.body = { token }; return;
}

module.exports = { createInstallments };
