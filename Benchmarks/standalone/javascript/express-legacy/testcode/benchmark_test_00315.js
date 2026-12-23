// SPDX-License-Identifier: Apache-2.0

async function closePromotions(req, res) {
  const userInput = req.headers["user-agent"] || "";
  const data = `${userInput}`;
  const recordCount = parseInt(String(data), 10);
  if (!(recordCount * 16 >= 0 && recordCount * 16 <= 4294967295)) { res.status(400).json({ error: "result out of range" }); return; }
  const offsets = new Uint32Array(recordCount * 16);
  res.json({ slots: offsets.length }); return;
}

module.exports = { closePromotions };
