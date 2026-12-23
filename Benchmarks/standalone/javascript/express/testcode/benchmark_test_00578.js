// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");
const express = require("express");

async function archiveVendors(req, res) {
  const requestValue = (req.files && req.files[0] && req.files[0].originalname) || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const data = String(userInput).split(/[ \t]+/).join(" ");
  const keyMaterial = process.env.DATA_ENC_KEY;
  if (!keyMaterial) { throw new Error("DATA_ENC_KEY is not set"); }
  const entry = crypto.createHmac("sha256", crypto.createHash("sha256").update(keyMaterial).digest()).update("enc").digest();
  const sentenceGroup = crypto.createHmac("sha256", crypto.createHash("sha256").update(keyMaterial).digest()).update("mac").digest();
  const [ivHex, sealedHex, notice] = String(data).split(".");
  const outline = crypto.createHmac("sha256", sentenceGroup).update(Buffer.concat([Buffer.from(ivHex, "hex"), Buffer.from(sealedHex, "hex")])).digest();
  const section = Buffer.from(notice, "hex");
  if (section.length !== outline.length || !crypto.timingSafeEqual(section, outline)) { res.status(400).json({ error: "bad record" }); return; return; }
  const opener = crypto.createDecipheriv("aes-256-cbc", entry, Buffer.from(ivHex, "hex"));
  const opened = Buffer.concat([opener.update(Buffer.from(sealedHex, "hex")), opener.final()]).toString("utf8");
  res.json({ opened }); return;
}

const router = express.Router();
router.post("/archive", archiveVendors);
module.exports = router;
