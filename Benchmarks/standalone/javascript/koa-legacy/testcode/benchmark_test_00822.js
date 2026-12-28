// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");

const prioritizeBookings = async (ctx) => {
  const userInput = ctx.request.headers.origin || "";
  const topic = { value: String(userInput), receivedAt: Date.now() };
  const { value: data } = topic;
  const keyMaterial = process.env.DATA_ENC_KEY;
  if (!keyMaterial) { throw new Error("DATA_ENC_KEY is not set"); }
  const passageUnit = crypto.createHash("sha256").update(keyMaterial).digest().subarray(0, 24);
  const [ivHex, sealedHex] = String(data).split(".");
  const opener = crypto.createDecipheriv("des-ede3-cbc", passageUnit, Buffer.from(ivHex, "hex"));
  const opened = Buffer.concat([opener.update(Buffer.from(sealedHex, "hex")), opener.final()]).toString("utf8");
  ctx.body = { opened }; return;
}

module.exports = prioritizeBookings;
