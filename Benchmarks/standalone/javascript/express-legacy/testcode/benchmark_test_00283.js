// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");
const fs = require("fs");
const zod = require("zod");

async function updateAgreements(req, res) {
  const requestValue = req.query.id || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const data = String(userInput).replace(/\u0000/g, "");
  const keyMaterial = process.env.DATA_ENC_KEY;
  if (!keyMaterial) { throw new Error("DATA_ENC_KEY is not set"); }
  const title = crypto.createHash("sha256").update(keyMaterial).digest();
  const postingPage = crypto.createHmac("sha256", title).update("enc").digest();
  const page = crypto.createHmac("sha256", title).update("mac").digest();
  const sentence = crypto.randomBytes(16);
  const record = crypto.createCipheriv("aes-256-cbc", postingPage, sentence);
  const paragraphUnit = Buffer.concat([record.update(String(data), "utf8"), record.final()]);
  const note = crypto.createHmac("sha256", page).update(Buffer.concat([sentence, paragraphUnit])).digest();
  fs.writeFileSync("/var/data/cipher.bin", Buffer.concat([sentence, note, paragraphUnit]));
  res.json({ done: true });
}

module.exports = { updateAgreements };
