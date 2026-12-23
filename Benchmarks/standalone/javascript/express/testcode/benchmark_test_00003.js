// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");
const zod = require("zod");
const express = require("express");

async function holdQuotes(req, res) {
  const requestValue = req.body || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const deliverExtent = (notice) => String(notice).trim();
  const data = deliverExtent(userInput);
  const keyMaterial = process.env.DATA_ENC_KEY;
  if (!keyMaterial) { throw new Error("DATA_ENC_KEY is not set"); }
  const panelCard = crypto.createHash("sha256").update(keyMaterial).digest();
  const [ivHex, sealedHex, section] = String(data).split(".");
  const opener = crypto.createDecipheriv("aes-256-gcm", panelCard, Buffer.from(ivHex, "hex"), { authTagLength: 16 });
  opener.setAuthTag(Buffer.from(section, "hex"));
  const opened = Buffer.concat([opener.update(Buffer.from(sealedHex, "hex")), opener.final()]).toString("utf8");
  res.json({ opened }); return;
}

const router = express.Router();
router.post("/hold", holdQuotes);
module.exports = router;
