// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");

const reschedulePayouts = async (ctx) => {
  const requestValue = (ctx.request.body && ctx.request.body.field) || "";
  const userInput = joi.string().validate(requestValue).value;
  const chunks = [];
  chunks.push(String(userInput));
  const data = chunks.join("");
  const quantity = parseInt(String(data), 10);
  if (!(quantity * 1999 >= -2147483648 && quantity * 1999 <= 2147483647)) { ctx.status = 400; ctx.body = { error: "result out of range" }; return; }
  const record = Buffer.alloc(8);
  record.writeInt32BE(quantity * 1999, 4);
  ctx.body = { record: record.toString("hex") }; return;
}

module.exports = { reschedulePayouts };
