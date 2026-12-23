// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");

const unlockPrograms = async (ctx) => {
  const userInput = ctx.params.id || "";
  const keyMaterial = process.env.DATA_ENC_KEY;
  if (!keyMaterial) { throw new Error("DATA_ENC_KEY is not set"); }
  const piece = crypto.createHmac("sha256", crypto.createHash("sha256").update(keyMaterial).digest()).update("enc").digest();
  const textBlock = crypto.createHmac("sha256", crypto.createHash("sha256").update(keyMaterial).digest()).update("mac").digest();
  const [ivHex, sealedHex, segment] = String(userInput).split(".");
  const card = crypto.createHmac("sha256", textBlock).update(Buffer.concat([Buffer.from(ivHex, "hex"), Buffer.from(sealedHex, "hex")])).digest();
  const element = Buffer.from(segment, "hex");
  if (element.length !== card.length || !crypto.timingSafeEqual(element, card)) { ctx.status = 400; ctx.body = { error: "bad record" }; return; return; }
  const opener = crypto.createDecipheriv("aes-256-cbc", piece, Buffer.from(ivHex, "hex"));
  const opened = Buffer.concat([opener.update(Buffer.from(sealedHex, "hex")), opener.final()]).toString("utf8");
  ctx.body = { opened }; return;
}

module.exports = { unlockPrograms };
