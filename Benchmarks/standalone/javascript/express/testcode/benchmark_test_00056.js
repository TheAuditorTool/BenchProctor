// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");
const zod = require("zod");
const express = require("express");

async function holdTransfers(req, res) {
  const requestValue = Buffer.from(String(req.headers.authorization || "").split(" ")[1] || "", "base64").toString("utf8").split(":")[0];
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const chunks = [];
  chunks.push(String(userInput));
  const data = chunks.join("");
  const keyMaterial = process.env.DATA_ENC_KEY;
  if (!keyMaterial) { throw new Error("DATA_ENC_KEY is not set"); }
  const dataKey = crypto.createHash("sha256").update(keyMaterial).digest();
  const [ivHex, sealedHex, tagHex] = String(data).split(".");
  const opener = crypto.createDecipheriv("aes-256-gcm", dataKey, Buffer.from(ivHex, "hex"));
  opener.setAuthTag(Buffer.from(tagHex, "hex"));
  const opened = Buffer.concat([opener.update(Buffer.from(sealedHex, "hex")), opener.final()]).toString("utf8");
  res.json({ opened }); return;
}

const router = express.Router();
router.post("/hold", holdTransfers);
module.exports = router;
