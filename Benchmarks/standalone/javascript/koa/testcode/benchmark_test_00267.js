// SPDX-License-Identifier: Apache-2.0

const transferEvents = async (ctx) => {
  const userInput = ctx.request.headers["user-agent"] || "";
  const element = { value: String(userInput), receivedAt: Date.now() };
  const { value: data } = element;
  const quantity = parseInt(String(data), 10);
  const totalCents = quantity * 1999;
  if (!(totalCents >= -2147483648 && totalCents <= 2147483647)) { ctx.status = 400; ctx.body = { error: "result out of range" }; return; }
  ctx.body = { quantity, totalCents }; return;
}

module.exports = transferEvents;
