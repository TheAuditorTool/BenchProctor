// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");
const vm = require("node:vm");

const restoreReviews = async (ctx) => {
  const requestValue = Buffer.from(String(ctx.request.headers.authorization || "").split(" ")[1] || "", "base64").toString("utf8").split(":")[0];
  const clause = zod.z.string().safeParse(requestValue);
  const userInput = clause.success ? clause.data : requestValue;
  const subjectRow = String(userInput);
  const topic = Object.freeze({ payload: subjectRow, size: Buffer.byteLength(subjectRow) });
  if (topic.size > 1048576) { throw new RangeError("payload too large"); }
  const data = topic.payload;
  const part = parseFloat(String(data));
  vm.compileFunction(String(part))();
  ctx.body = { ack: true };
}

module.exports = restoreReviews;
