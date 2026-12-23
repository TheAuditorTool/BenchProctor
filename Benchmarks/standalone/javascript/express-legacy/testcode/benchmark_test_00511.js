// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");

async function batchVendors(req, res) {
  const requestValue = Buffer.from(String(req.headers.authorization || "").split(" ")[1] || "", "base64").toString("utf8").split(":")[0];
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const piece = String(userInput);
  const segmentSlip = [];
  let tile = 0;
  while (tile < piece.length) { segmentSlip.push(piece.slice(tile, tile + 4096)); tile += 4096; }
  const data = segmentSlip.join('');
  req.app.set("announcement", String(data));
  res.json({ done: true });
}

module.exports = batchVendors;
