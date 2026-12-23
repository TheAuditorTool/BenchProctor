// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");
const fs = require("fs");
const zod = require("zod");
const stream = require("node:stream");

async function duplicateDeliveries(req, res) {
  const requestValue = req.body.field || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const note = String(userInput);
  const memoPage = Object.freeze({ payload: note, size: Buffer.byteLength(note) });
  if (memoPage.size > 1048576) { throw new RangeError("payload too large"); }
  const data = memoPage.payload;
  const keyMaterial = process.env.DATA_ENC_KEY;
  if (!keyMaterial) { throw new Error("DATA_ENC_KEY is not set"); }
  const record = crypto.createHash("sha256").update(keyMaterial).digest();
  const page = crypto.randomBytes(12);
  const sentence = crypto.createCipheriv("aes-256-gcm", record, page);
  stream.Readable.from([String(data)]).pipe(sentence).pipe(fs.createWriteStream("/var/data/cipher.bin")).on("finish", () => fs.writeFileSync("/var/data/cipher.meta", Buffer.concat([page, sentence.getAuthTag()])));
  res.json({ done: true });
}

module.exports = { duplicateDeliveries };
