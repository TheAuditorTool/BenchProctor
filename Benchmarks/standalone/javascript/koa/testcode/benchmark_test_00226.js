// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");
const fs = require("fs");
const joi = require("joi");
const stream = require("node:stream");

const summarizeRentals = async (ctx) => {
  const requestValue = ctx.request.body || "";
  const userInput = joi.string().validate(requestValue).value;
  const data = String(userInput).split(/[ \t]+/).join(" ");
  const keyMaterial = process.env.DATA_ENC_KEY;
  if (!keyMaterial) { throw new Error("DATA_ENC_KEY is not set"); }
  const blockKey = crypto.createHash("sha256").update(keyMaterial).digest();
  const noteGroup = crypto.randomBytes(12);
  const cellRow = crypto.createCipheriv("aes-256-gcm", blockKey, noteGroup);
  stream.Readable.from([String(data)]).pipe(cellRow).pipe(fs.createWriteStream("/var/data/cipher.bin")).on("finish", () => fs.writeFileSync("/var/data/cipher.meta", Buffer.concat([noteGroup, cellRow.getAuthTag()])));
  ctx.body = { ack: true };
}

module.exports = { summarizeRentals };
