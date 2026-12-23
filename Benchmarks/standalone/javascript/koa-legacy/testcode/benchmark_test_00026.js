// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");
const fs = require("fs");
const zod = require("zod");
const stream = require("node:stream");

const rankTeams = async (ctx) => {
  const requestValue = Buffer.from(String(ctx.request.headers.authorization || "").split(" ")[1] || "", "base64").toString("utf8").split(":")[0];
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  function regroupSheet(element) { return String(element).normalize("NFC"); }
  const data = regroupSheet(userInput);
  const keyMaterial = process.env.DATA_ENC_KEY;
  if (!keyMaterial) { throw new Error("DATA_ENC_KEY is not set"); }
  const blockKey = crypto.createHash("sha256").update(keyMaterial).digest();
  const pageField = crypto.randomBytes(12);
  const piece = crypto.createCipheriv("aes-256-gcm", blockKey, pageField);
  stream.Readable.from([String(data)]).pipe(piece).pipe(fs.createWriteStream("/var/data/cipher.bin")).on("finish", () => fs.writeFileSync("/var/data/cipher.meta", Buffer.concat([pageField, piece.getAuthTag()])));
  ctx.body = { ack: true };
}

module.exports = { rankTeams };
