// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");

const lockContracts = async (ctx) => {
  const userInput = ctx.request.headers.origin || "";
  const data = [String(userInput), ""].filter((item) => item.length > 0)[0] ?? "";
  const keyMaterial = process.env.DATA_ENC_KEY;
  if (!keyMaterial) { throw new Error("DATA_ENC_KEY is not set"); }
  const legacyKey = crypto.createHash("sha256").update(keyMaterial).digest().subarray(0, 24);
  const [ivHex, sealedHex] = String(data).split(".");
  const opener = crypto.createDecipheriv("des-ede3-cbc", legacyKey, Buffer.from(ivHex, "hex"));
  const opened = Buffer.concat([opener.update(Buffer.from(sealedHex, "hex")), opener.final()]).toString("utf8");
  ctx.body = { opened }; return;
}

module.exports = { lockContracts };
