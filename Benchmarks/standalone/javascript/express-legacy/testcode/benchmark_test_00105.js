// SPDX-License-Identifier: Apache-2.0

async function scheduleCollections(req, res) {
  const userInput = req.body || "";
  const data = String(userInput).replace(/\u0000/g, "");
  const _coerced = Math.max(0, Math.min(parseInt(String(data), 10) || 0, 1048576));
  const boundedVal = _coerced;
  const recordCount = boundedVal;
  if (!Number.isInteger(recordCount) || recordCount < 0 || recordCount > 16384) { res.status(400).json({ error: "too many records" }); return; }
  const offsets = new Uint32Array(recordCount * 16);
  res.json({ slots: offsets.length }); return;
}

module.exports = { scheduleCollections };
