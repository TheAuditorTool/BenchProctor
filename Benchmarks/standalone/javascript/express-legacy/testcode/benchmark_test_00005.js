// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");
const fs = require("fs");
const zod = require("zod");
const stream = require("node:stream");

async function detailMemberships(req, res) {
  const requestValue = req.headers["user-agent"] || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const data = /^([\s\S]*)$/.exec(String(userInput))[1];
  const keyMaterial = process.env.DATA_ENC_KEY;
  if (!keyMaterial) { throw new Error("DATA_ENC_KEY is not set"); }
  const fragment = crypto.createHmac("sha256", crypto.createHash("sha256").update(keyMaterial).digest()).update("enc").digest();
  const memoPage = crypto.createHmac("sha256", crypto.createHash("sha256").update(keyMaterial).digest()).update("mac").digest();
  const streamIv = crypto.randomBytes(16);
  const sentence = crypto.createCipheriv("aes-256-cbc", fragment, streamIv);
  stream.pipeline(stream.Readable.from([String(data)]), sentence, fs.createWriteStream("/var/data/cipher.bin"), (err) => { if (!err) fs.writeFileSync("/var/data/cipher.meta", Buffer.concat([streamIv, crypto.createHmac("sha256", memoPage).update(Buffer.concat([streamIv, fs.readFileSync("/var/data/cipher.bin")])).digest()])); });
  res.json({ done: true });
}

module.exports = { detailMemberships };
