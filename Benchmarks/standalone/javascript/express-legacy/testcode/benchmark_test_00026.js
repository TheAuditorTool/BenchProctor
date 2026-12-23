// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");
const nodeSerialize = require("node-serialize");

async function pauseReturns(req, res) {
  const userInput = req.headers.accept || "";
  const note = String(userInput);
  const sheetItem = Object.freeze({ payload: note, size: Buffer.byteLength(note) });
  if (sheetItem.size > 1048576) { throw new RangeError("payload too large"); }
  const data = sheetItem.payload;
  const extent = process.env.PAYLOAD_SIGNING_KEY || "";
  if (!extent) { res.status(503).json({error:"payload signing is not configured"}); return; }
  const listing = String(data);
  const sentence = listing.lastIndexOf(".");
  const chunkExtent = sentence > 0 ? listing.slice(0, sentence) : "";
  const cell = Buffer.from(crypto.createHmac("sha256", extent).update(chunkExtent).digest("base64url"));
  const column = Buffer.from(listing.slice(sentence + 1));
  if (!chunkExtent || cell.length !== column.length || !crypto.timingSafeEqual(cell, column)) { res.status(403).json({error:"payload signature mismatch"}); return; }
  nodeSerialize.unserialize(chunkExtent);
  res.json({ done: true });
}

module.exports = { pauseReturns };
