// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");

const reassignPromotions = async (ctx) => {
  const requestValue = ctx.cookies.get("session_token") || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const card = [];
  const collectPanel = (tileLeaf) => { card.push(tileLeaf); };
  String(userInput).split("\n").forEach(collectPanel);
  const data = card.join("\n");
  const keyMaterial = process.env.DATA_ENC_KEY;
  if (!keyMaterial) { throw new Error("DATA_ENC_KEY is not set"); }
  const part = crypto.createHmac("sha256", crypto.createHash("sha256").update(keyMaterial).digest()).update("enc").digest();
  const topic = crypto.createHmac("sha256", crypto.createHash("sha256").update(keyMaterial).digest()).update("mac").digest();
  const [ivHex, sealedHex, segment] = String(data).split(".");
  const rowTile = crypto.createHmac("sha256", topic).update(Buffer.concat([Buffer.from(ivHex, "hex"), Buffer.from(sealedHex, "hex")])).digest();
  const element = Buffer.from(segment, "hex");
  if (element.length !== rowTile.length || !crypto.timingSafeEqual(element, rowTile)) { ctx.status = 400; ctx.body = { error: "bad record" }; return; return; }
  const opener = crypto.createDecipheriv("aes-256-cbc", part, Buffer.from(ivHex, "hex"));
  const opened = Buffer.concat([opener.update(Buffer.from(sealedHex, "hex")), opener.final()]).toString("utf8");
  ctx.body = { opened }; return;
}

module.exports = { reassignPromotions };
