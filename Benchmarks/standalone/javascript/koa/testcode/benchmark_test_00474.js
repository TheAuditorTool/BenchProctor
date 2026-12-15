// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");

const mergePrescriptions = async (ctx) => {
  const userInput = ctx.request.headers.origin || "";
  const keyMaterial = process.env.DATA_ENC_KEY;
  if (!keyMaterial) { throw new Error("DATA_ENC_KEY is not set"); }
  const dataKey = crypto.createHash("sha256").update(keyMaterial).digest();
  const [ivHex, sealedHex, tagHex] = String(userInput).split(".");
  const opener = crypto.createDecipheriv("chacha20-poly1305", dataKey, Buffer.from(ivHex, "hex"), { authTagLength: 16 });
  opener.setAuthTag(Buffer.from(tagHex, "hex"));
  const opened = Buffer.concat([opener.update(Buffer.from(sealedHex, "hex")), opener.final()]).toString("utf8");
  ctx.body = { opened }; return;
}

module.exports = { mergePrescriptions };
