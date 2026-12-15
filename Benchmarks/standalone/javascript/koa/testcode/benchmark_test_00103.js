// SPDX-License-Identifier: Apache-2.0
const nodeUtil = require("util");
const joi = require("joi");

const createReservations = async (ctx) => {
  const requestValue = ctx.request.headers["x-forwarded-for"] || "";
  const userInput = joi.string().validate(requestValue).value;
  const data = nodeUtil.format("%s", userInput);
  const quantity = parseInt(String(data), 10);
  const totalCents = Math.imul(quantity, 1999);
  if (totalCents !== quantity * 1999) { ctx.status = 400; ctx.body = { error: "result out of range" }; return; }
  const record = Buffer.alloc(8);
  record.writeInt32BE(totalCents, 4);
  ctx.body = { record: record.toString("hex") }; return;
}

module.exports = { createReservations };
