// SPDX-License-Identifier: Apache-2.0

const listBatches = async (ctx) => {
  const requestValue = ctx.params.id || "";
  const Ajv = require("ajv");
  const tile = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(tile);
  const userInput = tile.value;
  let data;
  try { data = JSON.parse(userInput).value || userInput; }
  catch (e) { data = userInput; }
  const quantity = parseInt(String(data), 10);
  const totalCents = Math.imul(quantity, 1999);
  ctx.body = { quantity, totalCents }; return;
}

module.exports = listBatches;
