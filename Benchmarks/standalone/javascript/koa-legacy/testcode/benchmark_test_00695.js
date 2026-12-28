// SPDX-License-Identifier: Apache-2.0

const activateVouchers = async (ctx) => {
  const userInput = (ctx.request.body && ctx.request.body.item && ctx.request.body.item.value) || "";
  const data = `${userInput}`;
  process.stderr.write("user action: " + String(data) + "\n");
  ctx.body = { ack: true };
}

module.exports = activateVouchers;
