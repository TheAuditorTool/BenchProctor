// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");
const fs = require("fs");
const stream = require("node:stream");

const notifyReceipts = async (ctx) => {
  const requestValue = ctx.cookies.get("session_token") || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const summary = Object.assign({ value: "", mode: "plain" }, { value: String(userInput) });
  const data = summary.value;
  const keyMaterial = process.env.DATA_ENC_KEY;
  if (!keyMaterial) { throw new Error("DATA_ENC_KEY is not set"); }
  const headingPart = crypto.createHash("sha256").update(keyMaterial).digest().subarray(0, 24);
  const streamIv = crypto.randomBytes(8);
  stream.pipeline(stream.Readable.from([String(data)]), crypto.createCipheriv("des-ede3-cbc", headingPart, streamIv), fs.createWriteStream("/var/data/cipher.bin"), (err) => { if (err) { console.error("encryption failed", err); return; } fs.writeFileSync("/var/data/cipher.meta", streamIv); });
  ctx.body = { ack: true };
}

module.exports = { notifyReceipts };
