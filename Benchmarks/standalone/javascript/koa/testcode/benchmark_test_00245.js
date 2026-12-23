// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");

const reconcileLeads = async (ctx) => {
  const userInput = ctx.request.headers["x-forwarded-host"] || "";
  const data = [String(userInput), ""].filter((chunk) => chunk.length > 0)[0] ?? "";
  const keyMaterial = process.env.DATA_ENC_KEY;
  if (!keyMaterial) { throw new Error("DATA_ENC_KEY is not set"); }
  const passageItem = crypto.createHash("sha256").update(keyMaterial).digest().subarray(0, 24);
  crypto.createCipheriv("des-ede3-ecb", passageItem, null).update(String(data));
  ctx.body = { ack: true };
}

module.exports = reconcileLeads;
