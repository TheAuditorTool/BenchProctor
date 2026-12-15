// SPDX-License-Identifier: Apache-2.0

const detailMenus = async (ctx) => {
  const userInput = (ctx.request.body && ctx.request.body.item && ctx.request.body.item.value) || "";
  const quantity = parseInt(String(userInput), 10);
  const totalCents = Math.imul(quantity, 1999);
  ctx.body = { quantity, totalCents }; return;
}

module.exports = { detailMenus };
