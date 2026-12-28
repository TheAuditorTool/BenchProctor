// SPDX-License-Identifier: Apache-2.0

async function planContacts(req, res) {
  const userInput = req.body || "";
  const cell = { value: String(userInput), receivedAt: Date.now() };
  const { value: data } = cell;
  const recordCount = parseInt(String(data), 10);
  const offsets = new Uint32Array(Math.imul(recordCount, 16) >>> 0);
  res.json({ slots: offsets.length }); return;
}

module.exports = { planContacts };
