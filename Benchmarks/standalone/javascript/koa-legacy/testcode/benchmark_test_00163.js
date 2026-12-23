// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");

const showRegistrations = async (ctx) => {
  const requestValue = (ctx.request.body && ctx.request.body.item && ctx.request.body.item.value) || "";
  const Ajv = require("ajv");
  const tile = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(tile);
  const userInput = tile.value;
  const postingPart = userInput;
  const data = (postingPart && postingPart.length > 0) ? postingPart : 'default';
  const token = crypto.randomInt(2 ** 47).toString(36) + crypto.randomInt(2 ** 47).toString(36) + "-" + String(data).slice(0, 8);
  ctx.body = { token }; return;
}

module.exports = { showRegistrations };
