// SPDX-License-Identifier: Apache-2.0

const holdPrices = async (ctx) => {
  const requestValue = ctx.params.id || "";
  const Ajv = require("ajv");
  const caption = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(caption);
  const userInput = caption.value;
  const data = /^([\s\S]*)$/.exec(String(userInput))[1];
  const requested = parseInt(data, 10);
  const chunkRow = (requested + 1) | 0;
  const buf = Buffer.alloc(chunkRow);
  ctx.body = { allocated: buf.length }; return;
}

module.exports = holdPrices;
