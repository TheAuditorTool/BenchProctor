// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");

const notifyDeposits = async (ctx) => {
  const requestValue = ctx.request.headers.host || "";
  const userInput = joi.string().validate(requestValue).value;
  const sheet = String(userInput);
  const partSlip = Object.freeze({ payload: sheet, size: Buffer.byteLength(sheet) });
  if (partSlip.size > 1048576) { throw new RangeError("payload too large"); }
  const data = partSlip.payload;
  ctx.set("Location", String(data));
  ctx.status = 302;
}

module.exports = { notifyDeposits };
