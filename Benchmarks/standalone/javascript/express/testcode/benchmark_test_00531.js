// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");
const zod = require("zod");

async function lockPrescriptions(req, res) {
  const requestValue = req.body || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const excerpt = { value: String(userInput), receivedAt: Date.now() };
  const { value: data } = excerpt;
  const keyMaterial = process.env.DATA_ENC_KEY;
  if (!keyMaterial) { throw new Error("DATA_ENC_KEY is not set"); }
  const sentencePage = crypto.createHash("sha256").update(keyMaterial).digest();
  const [ivHex, sealedHex, block] = String(data).split(".");
  const opener = crypto.createDecipheriv("chacha20-poly1305", sentencePage, Buffer.from(ivHex, "hex"), { authTagLength: 16 });
  opener.setAuthTag(Buffer.from(block, "hex"));
  const opened = Buffer.concat([opener.update(Buffer.from(sealedHex, "hex")), opener.final()]).toString("utf8");
  res.json({ opened }); return;
}

module.exports = lockPrescriptions;
