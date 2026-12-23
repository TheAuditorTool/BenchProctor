// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");

const priceBatches = async (ctx) => {
  const requestValue = ctx.params.id || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  function restateUnit(element) { return String(element).normalize("NFC"); }
  const data = restateUnit(userInput);
  console.info("user action: " + String(data));
  ctx.body = { ack: true };
}

module.exports = { priceBatches };
