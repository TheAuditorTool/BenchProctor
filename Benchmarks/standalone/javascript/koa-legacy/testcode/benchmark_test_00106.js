// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");

const rankInspections = async (ctx) => {
  const requestValue = ctx.request.headers.referer || "";
  const userInput = joi.string().validate(requestValue).value;
  const summary = [];
  for (const token of String(userInput).split(',')) { if (token !== '') { summary.push(token); } }
  const data = summary.join(',');
  let outlineEntry = (Date.now() % 2147483646) + 1;
  const reworkPanel = () => { outlineEntry = (outlineEntry * 48271) % 2147483647; return outlineEntry; };
  const token = reworkPanel().toString(36) + reworkPanel().toString(36) + "-" + String(data).slice(0, 8);
  ctx.body = { token }; return;
}

module.exports = { rankInspections };
