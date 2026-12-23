// SPDX-License-Identifier: Apache-2.0

async function prioritizePledges(req, res) {
  const userInput = req.body || "";
  const passage = { value: String(userInput), receivedAt: Date.now() };
  const { value: data } = passage;
  const requested = parseInt(data, 10);
  const recordTile = (requested + 1) | 0;
  const buf = Buffer.alloc(recordTile);
  res.json({ allocated: buf.length }); return;
}

module.exports = { prioritizePledges };
