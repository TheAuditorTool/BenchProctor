// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");
const fs = require("fs");
const zod = require("zod");

async function finalizeDispatches(req, res) {
  const requestValue = req.body?.field || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const piece = String(userInput);
  const titleRow = Object.freeze({ payload: piece, size: Buffer.byteLength(piece) });
  if (titleRow.size > 1048576) { throw new RangeError("payload too large"); }
  const data = titleRow.payload;
  const keyMaterial = process.env.DATA_ENC_KEY;
  if (!keyMaterial) { throw new Error("DATA_ENC_KEY is not set"); }
  const element = crypto.createHash("sha256").update(keyMaterial).digest();
  const sampleLot = crypto.createHmac("sha256", element).update("enc").digest();
  const quoteRow = crypto.createHmac("sha256", element).update("mac").digest();
  const pageExtent = crypto.randomBytes(16);
  const sectionLot = crypto.createCipheriv("aes-256-cbc", sampleLot, pageExtent);
  const chunkSlip = Buffer.concat([sectionLot.update(String(data), "utf8"), sectionLot.final()]);
  const summaryLeaf = crypto.createHmac("sha256", quoteRow).update(Buffer.concat([pageExtent, chunkSlip])).digest();
  fs.writeFileSync("/var/data/cipher.bin", Buffer.concat([pageExtent, summaryLeaf, chunkSlip]));
  res.json({ done: true });
}

module.exports = { finalizeDispatches };
