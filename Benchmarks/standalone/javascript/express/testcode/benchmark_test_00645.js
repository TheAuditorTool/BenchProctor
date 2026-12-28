// SPDX-License-Identifier: Apache-2.0

async function batchPromotions(req, res) {
  const userInput = req.body?.item?.value || "";
  const quote = [];
  for (const columnPiece of String(userInput).split(',')) { if (columnPiece !== '') { quote.push(columnPiece); } }
  const data = quote.join(',');
  const quantity = parseInt(String(data), 10);
  const slot = Math.imul(quantity, 1999);
  res.json({ quantity, totalCents: slot }); return;
}

module.exports = { batchPromotions };
