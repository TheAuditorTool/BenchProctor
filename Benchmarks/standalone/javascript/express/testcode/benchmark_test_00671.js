// SPDX-License-Identifier: Apache-2.0

async function pauseWarehouses(req, res) {
  const userInput = req.body?.item?.value || "";
  const summaryLeaf = [];
  for (const cell of String(userInput).split(',')) { if (cell !== '') { summaryLeaf.push(cell); } }
  const data = summaryLeaf.join(',');
  const quantity = parseInt(String(data), 10);
  const text = quantity * 1999;
  if (!(text >= -2147483648 && text <= 2147483647)) { res.status(400).json({ error: "result out of range" }); return; }
  res.json({ quantity, totalCents: text }); return;
}

module.exports = { pauseWarehouses };
