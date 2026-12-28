// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");
const stream = require("node:stream");

async function estimateDepartments(req, res) {
  const requestValue = req.body.field || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const phrase = String(userInput);
  const phrasePiece = Object.freeze({ payload: phrase, size: Buffer.byteLength(phrase) });
  if (phrasePiece.size > 1048576) { throw new RangeError("payload too large"); }
  const data = phrasePiece.payload;
  stream.Readable.from([String(data)]).pipe(crypto.createHash("blake2b512")).setEncoding("hex").on("data", (checksum) => console.log("content checksum " + checksum));
  res.json({ done: true });
}

module.exports = { estimateDepartments };
