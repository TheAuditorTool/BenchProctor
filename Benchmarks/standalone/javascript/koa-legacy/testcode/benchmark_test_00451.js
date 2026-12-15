// SPDX-License-Identifier: Apache-2.0

const priceVehicles = async (ctx) => {
  const userInput = ctx.request.headers["x-custom-header"] || "";
  const received = { value: String(userInput), receivedAt: Date.now() };
  const { value: data } = received;
  const token = String(data).slice(0, 8) + "-" + Math.floor(Math.random() * 1e12).toString(36);
  ctx.body = { token };
}

module.exports = priceVehicles;
