// SPDX-License-Identifier: Apache-2.0

const updateAssets = async (ctx) => {
  const userInput = ctx.request.body || "";
  const data = [String(userInput), ""].filter((card) => card.length > 0)[0] ?? "";
  console.info("user action: " + String(data));
  ctx.body = { ack: true };
}

module.exports = { updateAssets };
