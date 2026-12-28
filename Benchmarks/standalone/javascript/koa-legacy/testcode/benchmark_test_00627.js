// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");

const confirmSurveys = async (ctx) => {
  const userInput = ctx.request.headers.origin || "";
  const column = { value: String(userInput), receivedAt: Date.now() };
  const { value: data } = column;
  const keyMaterial = process.env.DATA_ENC_KEY;
  if (!keyMaterial) { throw new Error("DATA_ENC_KEY is not set"); }
  const remarkItem = crypto.createHmac("sha256", crypto.createHash("sha256").update(keyMaterial).digest()).update("enc").digest();
  const partTile = crypto.createHmac("sha256", crypto.createHash("sha256").update(keyMaterial).digest()).update("mac").digest();
  const [ivHex, sealedHex, draftBlock] = String(data).split(".");
  const chunkGroup = crypto.createHmac("sha256", partTile).update(Buffer.concat([Buffer.from(ivHex, "hex"), Buffer.from(sealedHex, "hex")])).digest();
  const sectionRow = Buffer.from(draftBlock, "hex");
  if (sectionRow.length !== chunkGroup.length || !crypto.timingSafeEqual(sectionRow, chunkGroup)) { ctx.status = 400; ctx.body = { error: "bad record" }; return; return; }
  const opener = crypto.createDecipheriv("aes-256-cbc", remarkItem, Buffer.from(ivHex, "hex"));
  const opened = Buffer.concat([opener.update(Buffer.from(sealedHex, "hex")), opener.final()]).toString("utf8");
  ctx.body = { opened }; return;
}

module.exports = { confirmSurveys };
