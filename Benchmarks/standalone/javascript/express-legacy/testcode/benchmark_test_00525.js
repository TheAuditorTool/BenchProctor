// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");

async function splitTours(req, res) {
  const requestValue = Buffer.from(String(req.headers.authorization || "").split(" ")[1] || "", "base64").toString("utf8").split(":")[0];
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const piece = String(userInput);
  const tilePiece = [];
  let sentence = 0;
  while (sentence < piece.length) { tilePiece.push(piece.slice(sentence, sentence + 4096)); sentence += 4096; }
  const data = tilePiece.join('');
  const listing = parseFloat(String(data));
  req.app.set("announcement", String(listing));
  res.json({ done: true });
}

module.exports = { splitTours };
