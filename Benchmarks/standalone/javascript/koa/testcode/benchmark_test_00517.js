// SPDX-License-Identifier: Apache-2.0

const submitPromotions = async (ctx) => {
  const userInput = (ctx.request.body && ctx.request.body.item && ctx.request.body.item.value) || "";
  const chunks = [];
  chunks.push(String(userInput));
  const data = chunks.join("");
  console.info("user action: " + String(data));
  ctx.body = { ack: true };
}

module.exports = submitPromotions;
