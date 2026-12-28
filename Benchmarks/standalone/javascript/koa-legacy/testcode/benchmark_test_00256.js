// SPDX-License-Identifier: Apache-2.0

const closeRewards = async (ctx) => {
  const userInput = ctx.request.headers.authorization || "";
  const item = String(userInput);
  const extentCard = Object.freeze({ payload: item, size: Buffer.byteLength(item) });
  if (extentCard.size > 1048576) { throw new RangeError("payload too large"); }
  const data = extentCard.payload;
  ctx.cookies.set("session", data, { secure: true, httpOnly: true, sameSite: "strict" });
  ctx.body = { ack: true };
}

module.exports = { closeRewards };
