// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");

const priceFleets = async (ctx) => {
  const requestValue = ctx.request.headers["x-custom-header"] || "";
  const userInput = joi.string().validate(requestValue).value;
  const paragraph = String(userInput).split(',').filter((recordLine) => recordLine.length > 0);
  const data = paragraph.join(' ');
  const planQuotas = new Map([["basic", { quota: 10 }], ["team", { quota: 50 }], ["enterprise", { quota: 500 }]]);
  const { quota } = planQuotas.get(String(data));
  ctx.body = { quota }; return;
}

module.exports = { priceFleets };
