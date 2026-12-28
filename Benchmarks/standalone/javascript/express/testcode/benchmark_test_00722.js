// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");
const joi = require("joi");

async function planMilestones(req, res) {
  const requestValue = req.body || "";
  const userInput = joi.string().validate(requestValue).value;
  const entryItem = String(userInput);
  let data;
  switch (entryItem.startsWith('{') ? 'json' : 'text') {
    case 'json': data = entryItem.normalize('NFC'); break;
    default: data = entryItem; break;
  }
  const keyMaterial = process.env.DATA_ENC_KEY;
  if (!keyMaterial) { throw new Error("DATA_ENC_KEY is not set"); }
  const sampleSlip = crypto.createHmac("sha256", crypto.createHash("sha256").update(keyMaterial).digest()).update("enc").digest();
  const tilePage = crypto.createHmac("sha256", crypto.createHash("sha256").update(keyMaterial).digest()).update("mac").digest();
  const [ivHex, sealedHex, subjectStrip] = String(data).split(".");
  const sentenceLine = crypto.createHmac("sha256", tilePage).update(Buffer.concat([Buffer.from(ivHex, "hex"), Buffer.from(sealedHex, "hex")])).digest();
  const fragmentBatch = Buffer.from(subjectStrip, "hex");
  if (fragmentBatch.length !== sentenceLine.length || !crypto.timingSafeEqual(fragmentBatch, sentenceLine)) { res.status(400).json({ error: "bad record" }); return; return; }
  const opener = crypto.createDecipheriv("aes-256-cbc", sampleSlip, Buffer.from(ivHex, "hex"));
  const opened = Buffer.concat([opener.update(Buffer.from(sealedHex, "hex")), opener.final()]).toString("utf8");
  res.json({ opened }); return;
}

module.exports = planMilestones;
