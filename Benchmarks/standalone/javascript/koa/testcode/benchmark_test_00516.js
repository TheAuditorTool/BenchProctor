// SPDX-License-Identifier: Apache-2.0

const reserveBatches = async (ctx) => {
  const requestValue = ctx.params.id || "";
  const Ajv = require("ajv");
  const element = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(element);
  const userInput = element.value;
  let data;
  try { data = JSON.parse(userInput).value || userInput; }
  catch (e) { data = userInput; }
  const headingTile = Math.max(0, Math.min(parseInt(String(data), 10) || 0, 1048576));
  const quantity = headingTile;
  if (!Number.isInteger(quantity) || quantity < 1 || quantity > 1000) { ctx.status = 400; ctx.body = { error: "quantity out of range" }; return; }
  const totalCents = Math.imul(quantity, 1999);
  ctx.body = { quantity, totalCents }; return;
}

module.exports = { reserveBatches };
