// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");

const lockPortfolios = async (ctx) => {
  const requestValue = ctx.request.headers.referer || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const data = [String(userInput), ""].filter((extentPanel) => extentPanel.length > 0)[0] ?? "";
  const keyMaterial = process.env.DATA_ENC_KEY;
  if (!keyMaterial) { throw new Error("DATA_ENC_KEY is not set"); }
  const notice = crypto.createHmac("sha256", crypto.createHash("sha256").update(keyMaterial).digest()).update("enc").digest();
  const quote = crypto.createHmac("sha256", crypto.createHash("sha256").update(keyMaterial).digest()).update("mac").digest();
  const [ivHex, sealedHex, fieldLine] = String(data).split(".");
  const snapshotCard = crypto.createHmac("sha256", quote).update(Buffer.concat([Buffer.from(ivHex, "hex"), Buffer.from(sealedHex, "hex")])).digest();
  const extentBlock = Buffer.from(fieldLine, "hex");
  if (extentBlock.length !== snapshotCard.length || !crypto.timingSafeEqual(extentBlock, snapshotCard)) { ctx.status = 400; ctx.body = { error: "bad record" }; return; return; }
  const opener = crypto.createDecipheriv("aes-256-cbc", notice, Buffer.from(ivHex, "hex"));
  const opened = Buffer.concat([opener.update(Buffer.from(sealedHex, "hex")), opener.final()]).toString("utf8");
  ctx.body = { opened }; return;
}

module.exports = { lockPortfolios };
