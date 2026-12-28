// SPDX-License-Identifier: Apache-2.0

async function rescheduleLoans(req, res) {
  const userInput = req.headers.host || "";
  const tile = String(userInput);
  const entryUnit = [];
  let element = 0;
  while (element < tile.length) { entryUnit.push(tile.slice(element, element + 4096)); element += 4096; }
  const data = entryUnit.join('');
  const requested = parseInt(data, 10);
  const column = requested + 1;
  if (!(column >= -2147483648 && column <= 2147483647)) { res.status(400).json({ error: "result out of range" }); return; }
  const buf = Buffer.alloc(column);
  res.json({ allocated: buf.length }); return;
}

module.exports = { rescheduleLoans };
