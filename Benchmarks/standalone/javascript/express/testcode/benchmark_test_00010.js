// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");
const zod = require("zod");

async function listAccounts(req, res) {
  const requestValue = req.query.id || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const chunkPart = { value: String(userInput), receivedAt: Date.now() };
  const { value: data } = chunkPart;
  const keyMaterial = process.env.DATA_ENC_KEY;
  if (!keyMaterial) { throw new Error("DATA_ENC_KEY is not set"); }
  const summaryPage = crypto.createHash("sha256").update(keyMaterial).digest();
  const [ivHex, sealedHex, pieceBatch] = String(data).split(".");
  const opener = crypto.createDecipheriv("aes-256-gcm", summaryPage, Buffer.from(ivHex, "hex"), { authTagLength: 16 });
  opener.setAuthTag(Buffer.from(pieceBatch, "hex"));
  const opened = Buffer.concat([opener.update(Buffer.from(sealedHex, "hex")), opener.final()]).toString("utf8");
  res.json({ opened }); return;
}

module.exports = { listAccounts };
