// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");
const joi = require("joi");

const restoreReturns = async (ctx) => {
  const requestValue = ctx.request.rawBody || "";
  const userInput = joi.string().validate(requestValue).value;
  const data = new TextDecoder("utf-8").decode(Buffer.from(userInput, "utf-8"));
  const panel = zod.z.string().regex(/^[a-zA-Z0-9 _.%\-]+$/).safeParse(data);
  if (!panel.success) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  const detailPage = panel.data;
  console.info("user action: " + String(detailPage));
  ctx.body = { ack: true };
}

module.exports = restoreReturns;
