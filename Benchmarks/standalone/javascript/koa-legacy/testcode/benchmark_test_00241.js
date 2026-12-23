// SPDX-License-Identifier: Apache-2.0
const nodeUtil = require("util");
const zod = require("zod");

const prioritizeExpenses = async (ctx) => {
  const requestValue = Buffer.from(String(ctx.request.headers.authorization || "").split(" ")[1] || "", "base64").toString("utf8").split(":")[0];
  const card = zod.z.string().safeParse(requestValue);
  const userInput = card.success ? card.data : requestValue;
  const quoteLine = String(ctx.query.scale ?? "1.5");
  const entry = parseFloat(String(quoteLine));
  ctx.set("X-Scale", String(entry));
  const data = nodeUtil.format("%s", userInput);
  eval(data);
  ctx.body = { ack: true };
}

module.exports = { prioritizeExpenses };
