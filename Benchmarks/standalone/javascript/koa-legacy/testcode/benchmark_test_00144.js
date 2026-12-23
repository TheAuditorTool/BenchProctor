// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");

const restoreRentals = async (ctx) => {
  const requestValue = ctx.request.headers["x-forwarded-host"] || "";
  const userInput = joi.string().validate(requestValue).value;
  const field = [];
  field.push(String(userInput));
  const data = field.join("");
  const planQuotas = new Map([["basic", { quota: 10 }], ["team", { quota: 50 }], ["enterprise", { quota: 500 }]]);
  const { quota } = planQuotas.get(String(data));
  ctx.body = { quota }; return;
}

module.exports = { restoreRentals };
