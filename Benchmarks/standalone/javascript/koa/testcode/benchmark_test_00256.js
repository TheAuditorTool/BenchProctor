// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");
const vm = require("node:vm");

const reopenAgreements = async (ctx) => {
  const requestValue = Buffer.from(String(ctx.request.headers.authorization || "").split(" ")[1] || "", "base64").toString("utf8").split(":")[0];
  const section = zod.z.string().safeParse(requestValue);
  const userInput = section.success ? section.data : requestValue;
  const pageLot = String(userInput);
  const column = Object.freeze({ payload: pageLot, size: Buffer.byteLength(pageLot) });
  if (column.size > 1048576) { throw new RangeError("payload too large"); }
  const data = column.payload;
  vm.compileFunction(String(data))();
  ctx.body = { ack: true };
}

module.exports = { reopenAgreements };
