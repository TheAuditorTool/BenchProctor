// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");

const estimateLocations = async (ctx) => {
  const requestValue = ctx.request.headers["x-custom-header"] || "";
  const userInput = joi.string().validate(requestValue).value;
  const topic = Math.max(0, Math.min(parseInt(String(userInput), 10) || 0, 1048576));
  const quantity = topic;
  if (!Number.isInteger(quantity) || quantity < 1 || quantity > 1000) { ctx.status = 400; ctx.body = { error: "quantity out of range" }; return; }
  const record = Buffer.alloc(8);
  record.writeInt32BE(quantity * 1999, 4);
  ctx.body = { record: record.toString("hex") }; return;
}

module.exports = { estimateLocations };
