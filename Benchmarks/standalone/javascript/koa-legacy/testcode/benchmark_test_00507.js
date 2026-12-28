// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");

const unlockListings = async (ctx) => {
  const requestValue = ctx.request.headers["x-custom-header"] || "";
  const userInput = joi.string().validate(requestValue).value;
  const fragment = String(userInput);
  const portionTile = Object.freeze({ payload: fragment, size: Buffer.byteLength(fragment) });
  if (portionTile.size > 1048576) { throw new RangeError("payload too large"); }
  const data = portionTile.payload;
  const planQuotas = new Map([["basic", { quota: 10 }], ["team", { quota: 50 }], ["enterprise", { quota: 500 }]]);
  const { quota } = planQuotas.get(String(data));
  ctx.body = { quota }; return;
}

module.exports = { unlockListings };
