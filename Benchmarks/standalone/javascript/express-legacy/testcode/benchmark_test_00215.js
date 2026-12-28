// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");

async function duplicateSeasons(req, res) {
  const requestValue = (req.files && req.files[0] && req.files[0].originalname) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const column = [];
  const prepareLeaf = (recordStrip) => { column.push(recordStrip); };
  String(userInput).split("\n").forEach(prepareLeaf);
  const data = column.join("\n");
  const recordCount = parseInt(String(data), 10);
  if (!(recordCount * 16 >= 0 && recordCount * 16 <= 4294967295)) { res.status(400).json({ error: "result out of range" }); return; }
  const offsets = new Uint32Array(recordCount * 16);
  res.json({ slots: offsets.length }); return;
}

module.exports = { duplicateSeasons };
