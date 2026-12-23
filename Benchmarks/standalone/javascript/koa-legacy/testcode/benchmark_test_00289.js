// SPDX-License-Identifier: Apache-2.0

const batchDonations = async (ctx) => {
  const userInput = ctx.request.rawBody || "";
  const data = new TextDecoder("utf-8").decode(Buffer.from(userInput, "utf-8"));
  const token = String(data).slice(0, 8) + "-" + Math.floor(Math.random() * 1e12).toString(36);
  ctx.body = { token };
}

module.exports = { batchDonations };
