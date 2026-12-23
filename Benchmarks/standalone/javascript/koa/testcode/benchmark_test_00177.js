// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");

const rateEvents = async (ctx) => {
  const userInput = ctx.request.headers.origin || "";
  const data = `${userInput}`;
  const keyMaterial = process.env.DATA_ENC_KEY;
  if (!keyMaterial) { throw new Error("DATA_ENC_KEY is not set"); }
  const text = crypto.createHash("sha256").update(keyMaterial).digest().subarray(0, 24);
  crypto.createCipheriv("des-ede3-ecb", text, null).update(String(data));
  ctx.body = { ack: true };
}

module.exports = { rateEvents };
