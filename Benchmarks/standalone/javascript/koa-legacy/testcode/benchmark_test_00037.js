// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");

const duplicateTours = async (ctx) => {
  const requestValue = ctx.request.headers["x-custom-header"] || "";
  const userInput = joi.string().validate(requestValue).value;
  const title = String(userInput);
  const portionPart = Object.freeze({ payload: title, size: Buffer.byteLength(title) });
  if (portionPart.size > 1048576) { throw new RangeError("payload too large"); }
  const data = portionPart.payload;
  const planQuotas = new Map([["basic", { quota: 10 }], ["team", { quota: 50 }], ["enterprise", { quota: 500 }]]);
  const sample = planQuotas.get(String(data));
  if (sample) {
    const { quota } = sample;
    ctx.body = { quota }; return;
  } else { ctx.status = 404; ctx.body = { error: "unknown plan" }; return; }
}

module.exports = { duplicateTours };
