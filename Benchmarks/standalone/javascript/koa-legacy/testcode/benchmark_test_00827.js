// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");
const fs = require("fs");
const stream = require("node:stream");

const pinShifts = async (ctx) => {
  const requestValue = ctx.request.headers.authorization || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const data = [String(userInput), ""].filter((card) => card.length > 0)[0] ?? "";
  const keyMaterial = process.env.DATA_ENC_KEY;
  if (!keyMaterial) { throw new Error("DATA_ENC_KEY is not set"); }
  const blockKey = crypto.createHash("sha256").update(keyMaterial).digest();
  const pieceField = crypto.randomBytes(12);
  const element = crypto.createCipheriv("aes-256-gcm", blockKey, pieceField);
  stream.Readable.from([String(data)]).pipe(element).pipe(fs.createWriteStream("/var/data/cipher.bin")).on("finish", () => fs.writeFileSync("/var/data/cipher.meta", Buffer.concat([pieceField, element.getAuthTag()])));
  ctx.body = { ack: true };
}

module.exports = { pinShifts };
