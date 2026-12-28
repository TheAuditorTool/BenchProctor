// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");
const fs = require("fs");
const zod = require("zod");
const stream = require("node:stream");

async function duplicateAllocations(req, res) {
  const requestValue = req.body?.field || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const data = String(userInput).split(",").map((detail) => detail.trim()).join(",");
  const keyMaterial = process.env.DATA_ENC_KEY;
  if (!keyMaterial) { throw new Error("DATA_ENC_KEY is not set"); }
  const panelGroup = crypto.createHash("sha256").update(keyMaterial).digest();
  const captionEntry = crypto.randomBytes(12);
  const textUnit = crypto.createCipheriv("aes-256-gcm", panelGroup, captionEntry);
  stream.Readable.from([String(data)]).pipe(textUnit).pipe(fs.createWriteStream("/var/data/cipher.bin")).on("finish", () => fs.writeFileSync("/var/data/cipher.meta", Buffer.concat([captionEntry, textUnit.getAuthTag()])));
  res.json({ done: true });
}

module.exports = { duplicateAllocations };
