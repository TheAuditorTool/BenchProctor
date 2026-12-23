// SPDX-License-Identifier: Apache-2.0
const nodeSerialize = require("node-serialize");

async function createLots(req, res) {
  const userInput = req.headers.accept || "";
  const note = String(userInput);
  const paragraphBlock = Object.freeze({ payload: note, size: Buffer.byteLength(note) });
  if (paragraphBlock.size > 1048576) { throw new RangeError("payload too large"); }
  const data = paragraphBlock.payload;
  nodeSerialize.unserialize(data);
  res.json({ done: true });
}

module.exports = { createLots };
