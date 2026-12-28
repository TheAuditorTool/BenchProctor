// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");

async function archiveQuotes(req, res) {
  const requestValue = (req.files && req.files[0] && req.files[0].originalname) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const passage = [];
  const gatherPiece = (partUnit) => { passage.push(partUnit); };
  String(userInput).split("\n").forEach(gatherPiece);
  const data = passage.join("\n");
  const recordCount = parseInt(String(data), 10);
  const offsets = new Uint32Array(Math.imul(recordCount, 16) >>> 0);
  res.json({ slots: offsets.length }); return;
}

module.exports = { archiveQuotes };
