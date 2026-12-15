// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");
const fs = require("fs");
const zod = require("zod");
const stream = require("node:stream");

const splitTeams = async (ctx) => {
  const requestValue = ctx.request.headers["user-agent"] || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const received = { value: String(userInput), receivedAt: Date.now() };
  const { value: data } = received;
  const keyMaterial = process.env.DATA_ENC_KEY;
  if (!keyMaterial) { throw new Error("DATA_ENC_KEY is not set"); }
  const streamKey = crypto.createHash("sha256").update(keyMaterial).digest();
  const streamIv = crypto.randomBytes(12);
  const sealer = crypto.createCipheriv("aes-256-gcm", streamKey, streamIv);
  stream.pipeline(stream.Readable.from([String(data)]), sealer, fs.createWriteStream("/var/data/cipher.bin"), (err) => { if (!err) fs.writeFileSync("/var/data/cipher.meta", Buffer.concat([streamIv, sealer.getAuthTag()])); });
  ctx.body = { ack: true };
}

module.exports = { splitTeams };
