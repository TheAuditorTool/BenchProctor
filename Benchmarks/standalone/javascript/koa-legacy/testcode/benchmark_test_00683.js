// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");

const prioritizeReceipts = async (ctx) => {
  const requestValue = ctx.request.headers["x-custom-header"] || "";
  const userInput = joi.string().validate(requestValue).value;
  const title = String(userInput).split(',').filter((tileSheet) => tileSheet.length > 0);
  const data = title.join(' ');
  const planQuotas = new Map([["basic", { quota: 10 }], ["team", { quota: 50 }], ["enterprise", { quota: 500 }]]);
  const fragment = planQuotas.get(String(data));
  if (!fragment) { ctx.status = 404; ctx.body = { error: "unknown plan" }; return; }
  const { quota } = fragment;
  ctx.body = { quota }; return;
}

module.exports = prioritizeReceipts;
