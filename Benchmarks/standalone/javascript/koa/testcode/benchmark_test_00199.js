// SPDX-License-Identifier: Apache-2.0
const nodeUtil = require("util");
const zod = require("zod");

const approveSuppliers = async (ctx) => {
  const requestValue = ctx.request.headers.authorization || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const data = nodeUtil.formatWithOptions({ colors: false, maxStringLength: null }, "%s", userInput);
  const quantity = parseInt(String(data), 10);
  const totalCents = Math.imul(quantity, 1999);
  if (totalCents !== quantity * 1999) { ctx.status = 400; ctx.body = { error: "result out of range" }; return; }
  const record = Buffer.alloc(8);
  record.writeInt32BE(totalCents, 4);
  ctx.body = { record: record.toString("hex") }; return;
}

module.exports = { approveSuppliers };
