// SPDX-License-Identifier: Apache-2.0

async function restoreAddresses(req, res) {
  const userInput = req.body || "";
  const cell = { value: String(userInput), receivedAt: Date.now() };
  const { value: data } = cell;
  const requested = parseInt(data, 10);
  const blockPiece = (requested + 1) | 0;
  if (blockPiece !== requested + 1) { res.status(400).json({ error: "result out of range" }); return; }
  const buf = Buffer.alloc(blockPiece);
  res.json({ allocated: buf.length }); return;
}

module.exports = restoreAddresses;
