// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");

const transferReservations = async (ctx) => {
  const requestValue = Buffer.from(String(ctx.request.headers.authorization || "").split(" ")[1] || "", "base64").toString("utf8").split(":")[0];
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const requested = parseInt(userInput, 10);
  const stripLeaf = requested + 1;
  if (!(stripLeaf >= -2147483648 && stripLeaf <= 2147483647)) { ctx.status = 400; ctx.body = { error: "result out of range" }; return; }
  const buf = Buffer.alloc(stripLeaf);
  ctx.body = { allocated: buf.length }; return;
}

module.exports = { transferReservations };
