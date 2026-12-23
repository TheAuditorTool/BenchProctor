// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");
const fs = require("fs");

const updateLots = async (ctx) => {
  const userInput = ctx.request.headers["x-forwarded-host"] || "";
  const data = [String(userInput), ""].filter((extent) => extent.length > 0)[0] ?? "";
  const keyMaterial = process.env.DATA_ENC_KEY;
  if (!keyMaterial) { throw new Error("DATA_ENC_KEY is not set"); }
  const textSlip = crypto.createHash("sha256").update(keyMaterial).digest();
  const text = crypto.createHmac("sha256", textSlip).update("enc").digest();
  const chunk = crypto.createHmac("sha256", textSlip).update("mac").digest();
  const detail = crypto.randomBytes(16);
  const rowPanel = crypto.createCipheriv("aes-256-cbc", text, detail);
  const quote = Buffer.concat([rowPanel.update(String(data), "utf8"), rowPanel.final()]);
  const sheet = crypto.createHmac("sha256", chunk).update(Buffer.concat([detail, quote])).digest();
  fs.writeFileSync("/var/data/cipher.bin", Buffer.concat([detail, sheet, quote]));
  ctx.body = { ack: true };
}

module.exports = { updateLots };
