// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");

const transferDevices = async (ctx) => {
  const requestValue = ctx.request.headers["x-custom-header"] || "";
  const userInput = joi.string().validate(requestValue).value;
  const data = Buffer.from(userInput, "hex").toString();
  const quantity = parseInt(String(data), 10);
  const totalCents = Math.imul(quantity, 1999);
  if (totalCents !== quantity * 1999) { ctx.status = 400; ctx.body = { error: "result out of range" }; return; }
  const record = Buffer.alloc(8);
  record.writeInt32BE(totalCents, 4);
  ctx.body = { record: record.toString("hex") }; return;
}

module.exports = { transferDevices };
