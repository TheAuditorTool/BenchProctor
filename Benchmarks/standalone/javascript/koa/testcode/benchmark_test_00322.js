// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");
const joi = require("joi");

const prioritizeReturns = async (ctx) => {
  const requestValue = ctx.params.id || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const heading = String(ctx.query.device ?? "unknown");
  const draftItem = String(heading).replace(/[\r\n]|[A-Za-z0-9]{4,}/g, "****");
  console.info("device " + draftItem);
  const data = [String(userInput), ""].filter((clause) => clause.length > 0)[0] ?? "";
  const cellRow = joi.string().pattern(/^[a-zA-Z0-9 _.%\-]+$/).required();
  const { error: itemBlock, value: chunkBlock } = cellRow.validate(data);
  if (itemBlock) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  console.info("user action: " + String(chunkBlock));
  ctx.body = { ack: true };
}

module.exports = { prioritizeReturns };
