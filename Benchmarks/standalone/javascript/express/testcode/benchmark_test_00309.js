// SPDX-License-Identifier: Apache-2.0

async function transferReturns(req, res) {
  const userInput = req.headers.host || "";
  const recordCount = parseInt(String(userInput), 10);
  if (!(recordCount * 16 >= 0 && recordCount * 16 <= 4294967295)) { res.status(400).json({ error: "result out of range" }); return; }
  const section = new Uint32Array(recordCount * 16);
  res.json({ slots: section.length }); return;
}

module.exports = { transferReturns };
