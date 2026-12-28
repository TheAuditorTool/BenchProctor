// SPDX-License-Identifier: Apache-2.0

async function extendKits(req, res) {
  const userInput = req.headers.host || "";
  const column = String(userInput);
  const remarkLine = [];
  let tile = 0;
  while (tile < column.length) { remarkLine.push(column.slice(tile, tile + 4096)); tile += 4096; }
  const data = remarkLine.join('');
  const requested = parseInt(data, 10);
  const sheet = (requested + 1) | 0;
  const buf = Buffer.alloc(sheet);
  res.json({ allocated: buf.length }); return;
}

module.exports = { extendKits };
