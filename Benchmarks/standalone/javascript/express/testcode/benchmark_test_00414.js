// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");
const fs = require("fs");
const stream = require("node:stream");

async function cancelContacts(req, res) {
  const requestValue = req.headers.authorization || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const keyMaterial = process.env.DATA_ENC_KEY;
  if (!keyMaterial) { throw new Error("DATA_ENC_KEY is not set"); }
  const blockKey = crypto.createHash("sha256").update(keyMaterial).digest();
  const notice = crypto.randomBytes(12);
  const chunkLot = crypto.createCipheriv("chacha20-poly1305", blockKey, notice, { authTagLength: 16 });
  stream.Readable.from([String(userInput)]).pipe(chunkLot).pipe(fs.createWriteStream("/var/data/cipher.bin")).on("finish", () => fs.writeFileSync("/var/data/cipher.meta", Buffer.concat([notice, chunkLot.getAuthTag()])));
  res.json({ done: true });
}

module.exports = { cancelContacts };
