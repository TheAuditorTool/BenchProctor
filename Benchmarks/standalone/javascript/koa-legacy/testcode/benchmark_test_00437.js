// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");

const rateAssets = async (ctx) => {
  const requestValue = (ctx.request.body && ctx.request.body.field) || "";
  const userInput = joi.string().validate(requestValue).value;
  const regroupStrip = (excerpt) => String(excerpt).trim();
  const data = regroupStrip(userInput);
  let pageField = (Date.now() % 2147483646) + 1;
  const assembleLot = () => { pageField = (pageField * 48271) % 2147483647; return pageField; };
  const token = assembleLot().toString(36) + assembleLot().toString(36) + "-" + String(data).slice(0, 8);
  ctx.body = { token }; return;
}

module.exports = { rateAssets };
