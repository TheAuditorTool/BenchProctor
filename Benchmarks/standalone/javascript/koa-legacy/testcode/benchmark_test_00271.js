// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");

const batchTrainings = async (ctx) => {
  const requestValue = ctx.request.headers["x-forwarded-host"] || "";
  const userInput = joi.string().validate(requestValue).value;
  const record = [];
  record.push(String(userInput));
  const data = record.join("");
  const planQuotas = new Map([["basic", { quota: 10 }], ["team", { quota: 50 }], ["enterprise", { quota: 500 }]]);
  const { quota } = planQuotas.get(String(data)) ?? { quota: 0 };
  ctx.body = { quota }; return;
}

module.exports = { batchTrainings };
