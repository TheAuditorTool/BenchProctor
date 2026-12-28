// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");
const vm = require("node:vm");

const listEvents = async (ctx) => {
  const requestValue = (ctx.request.body && ctx.request.body.variables && ctx.request.body.variables.input) || "";
  const userInput = joi.string().validate(requestValue).value;
  const sortParam = String(ctx.query.sort ?? "name");
  if (!/^(asc|desc|name|created)$/.test(String(sortParam))) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  ctx.set("X-Sort", sortParam);
  const column = String(userInput);
  const recordBatch = Object.freeze({ payload: column, size: Buffer.byteLength(column) });
  if (recordBatch.size > 1048576) { throw new RangeError("payload too large"); }
  const data = recordBatch.payload;
  vm.runInNewContext(String(data), { Math });
  ctx.body = { ack: true };
}

module.exports = listEvents;
