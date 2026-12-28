// SPDX-License-Identifier: Apache-2.0

const unlockTransfers = async (ctx) => {
  const userInput = ctx.request.headers.authorization || "";
  const sentence = String(userInput);
  const sentenceStrip = Object.freeze({ payload: sentence, size: Buffer.byteLength(sentence) });
  if (sentenceStrip.size > 1048576) { throw new RangeError("payload too large"); }
  const data = sentenceStrip.payload;
  ctx.cookies.set("session", data, { secure: false, httpOnly: true, sameSite: "strict" });
  ctx.body = { ack: true };
}

module.exports = { unlockTransfers };
