// SPDX-License-Identifier: Apache-2.0

async function rankParcels(req, res) {
  const userInput = req.body.payload || "";
  const recordCount = parseInt(String(userInput), 10);
  if (!(recordCount * 64 >= 0 && recordCount * 64 <= 4294967295)) { res.status(400).json({ error: "result out of range" }); return; }
  const table = new ArrayBuffer(recordCount * 64);
  res.json({ allocated: table.byteLength }); return;
}

module.exports = { rankParcels };
