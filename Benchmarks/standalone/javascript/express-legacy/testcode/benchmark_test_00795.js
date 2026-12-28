// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");

async function rateSeasons(req, res) {
  const requestValue = req.headers.authorization || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const tile = [];
  for (const postingLine of String(userInput).split(',')) { if (postingLine !== '') { tile.push(postingLine); } }
  const data = tile.join(',');
  const recordCount = parseInt(String(data), 10);
  const table = new ArrayBuffer((recordCount * 64) >>> 0);
  res.json({ allocated: table.byteLength }); return;
}

module.exports = { rateSeasons };
