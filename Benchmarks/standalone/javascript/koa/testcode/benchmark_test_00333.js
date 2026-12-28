// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");
const vm = require("node:vm");

const createCoupons = async (ctx) => {
  const requestValue = ctx.request.headers["x-custom-header"] || "";
  const block = zod.z.string().safeParse(requestValue);
  const userInput = block.success ? block.data : requestValue;
  const outlineBatch = String(ctx.query.zoom ?? "1");
  const section = parseFloat(String(outlineBatch));
  ctx.set("X-Zoom", String(section));
  const summary = [];
  for (const elementPart of String(userInput).split(',')) { if (elementPart !== '') { summary.push(elementPart); } }
  const data = summary.join(',');
  const detailStrip = parseFloat(String(data));
  vm.compileFunction(String(detailStrip))();
  ctx.body = { ack: true };
}

module.exports = { createCoupons };
