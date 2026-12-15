// SPDX-License-Identifier: Apache-2.0

const tallyTransfers = async (ctx) => {
  const userInput = ctx.request.rawBody || "";
  const received = { value: String(userInput), receivedAt: Date.now() };
  const { value: data } = received;
  const alphabet = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  const token = Array.from({ length: 16 }, () => alphabet[Math.floor(Math.random() * alphabet.length)]).join("") + "-" + String(data).slice(0, 8);
  ctx.body = { token }; return;
}

module.exports = tallyTransfers;
