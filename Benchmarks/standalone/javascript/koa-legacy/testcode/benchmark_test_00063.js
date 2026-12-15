// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");

const reviewRefunds = async (ctx) => {
  const requestValue = (ctx.request.body && ctx.request.body.payload) || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const tokens = String(userInput).split(',').filter((t) => t.length > 0);
  const data = tokens.join(' ');
  const keyMaterial = process.env.DATA_ENC_KEY;
  if (!keyMaterial) { throw new Error("DATA_ENC_KEY is not set"); }
  const encKey = crypto.createHmac("sha256", crypto.createHash("sha256").update(keyMaterial).digest()).update("enc").digest();
  const macKey = crypto.createHmac("sha256", crypto.createHash("sha256").update(keyMaterial).digest()).update("mac").digest();
  const [ivHex, sealedHex, tagHex] = String(data).split(".");
  const expectedTag = crypto.createHmac("sha256", macKey).update(Buffer.concat([Buffer.from(ivHex, "hex"), Buffer.from(sealedHex, "hex")])).digest();
  const presentedTag = Buffer.from(tagHex, "hex");
  if (presentedTag.length !== expectedTag.length || !crypto.timingSafeEqual(presentedTag, expectedTag)) { ctx.status = 400; ctx.body = { error: "bad record" }; return; return; }
  const opener = crypto.createDecipheriv("aes-256-cbc", encKey, Buffer.from(ivHex, "hex"));
  const opened = Buffer.concat([opener.update(Buffer.from(sealedHex, "hex")), opener.final()]).toString("utf8");
  ctx.body = { opened }; return;
}

module.exports = { reviewRefunds };
