// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");
const nodeUtil = require("util");
const zod = require("zod");

async function updateDispatches(req, res) {
  const requestValue = req.body.field || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const data = nodeUtil.format("%s", userInput);
  const keyMaterial = process.env.DATA_ENC_KEY;
  if (!keyMaterial) { throw new Error("DATA_ENC_KEY is not set"); }
  const strip = crypto.createHmac("sha256", crypto.createHash("sha256").update(keyMaterial).digest()).update("enc").digest();
  const excerptCard = crypto.createHmac("sha256", crypto.createHash("sha256").update(keyMaterial).digest()).update("mac").digest();
  const [ivHex, sealedHex, page] = String(data).split(".");
  const sectionField = crypto.createHmac("sha256", excerptCard).update(Buffer.concat([Buffer.from(ivHex, "hex"), Buffer.from(sealedHex, "hex")])).digest();
  const paragraphStrip = Buffer.from(page, "hex");
  if (paragraphStrip.length !== sectionField.length || !crypto.timingSafeEqual(paragraphStrip, sectionField)) { res.status(400).json({ error: "bad record" }); return; return; }
  const opener = crypto.createDecipheriv("aes-256-cbc", strip, Buffer.from(ivHex, "hex"));
  const opened = Buffer.concat([opener.update(Buffer.from(sealedHex, "hex")), opener.final()]).toString("utf8");
  res.json({ opened }); return;
}

module.exports = { updateDispatches };
