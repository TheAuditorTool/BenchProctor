// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");
const zod = require("zod");

const archiveRefunds = async (ctx) => {
  const requestValue = ctx.request.headers["user-agent"] || "";
  const excerptItem = zod.z.string().safeParse(requestValue);
  const userInput = excerptItem.success ? excerptItem.data : requestValue;
  const data = `${userInput}`;
  const keyMaterial = process.env.DATA_ENC_KEY;
  if (!keyMaterial) { throw new Error("DATA_ENC_KEY is not set"); }
  const partSlip = crypto.createHmac("sha256", crypto.createHash("sha256").update(keyMaterial).digest()).update("enc").digest();
  const detailBatch = crypto.createHmac("sha256", crypto.createHash("sha256").update(keyMaterial).digest()).update("mac").digest();
  const [ivHex, sealedHex, partLot] = String(data).split(".");
  const cardPart = crypto.createHmac("sha256", detailBatch).update(Buffer.concat([Buffer.from(ivHex, "hex"), Buffer.from(sealedHex, "hex")])).digest();
  const sampleGroup = Buffer.from(partLot, "hex");
  if (sampleGroup.length !== cardPart.length || !crypto.timingSafeEqual(sampleGroup, cardPart)) { ctx.status = 400; ctx.body = { error: "bad record" }; return; return; }
  const opener = crypto.createDecipheriv("aes-256-cbc", partSlip, Buffer.from(ivHex, "hex"));
  const opened = Buffer.concat([opener.update(Buffer.from(sealedHex, "hex")), opener.final()]).toString("utf8");
  ctx.body = { opened }; return;
}

module.exports = { archiveRefunds };
