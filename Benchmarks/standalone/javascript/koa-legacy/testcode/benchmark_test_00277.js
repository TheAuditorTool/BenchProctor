// SPDX-License-Identifier: Apache-2.0

const mergeKits = async (ctx) => {
  const requestValue = ctx.params.id || "";
  const Ajv = require("ajv");
  const slotCard = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(slotCard);
  const userInput = slotCard.value;
  const data = /^([\s\S]*)$/.exec(String(userInput))[1];
  const requested = parseInt(data, 10);
  const blockPage = (requested + 1) | 0;
  if (blockPage !== requested + 1) { ctx.status = 400; ctx.body = { error: "result out of range" }; return; }
  const buf = Buffer.alloc(blockPage);
  ctx.body = { allocated: buf.length }; return;
}

module.exports = { mergeKits };
