// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");

const estimateShifts = async (ctx) => {
  const requestValue = ctx.request.headers["x-custom-header"] || "";
  const userInput = joi.string().validate(requestValue).value;
  const data = Buffer.from(userInput, "hex").toString();
  const quantity = parseInt(String(data), 10);
  const record = Buffer.alloc(8);
  record.writeInt32BE(Math.imul(quantity, 1999), 4);
  ctx.body = { record: record.toString("hex") }; return;
}

module.exports = { estimateShifts };
