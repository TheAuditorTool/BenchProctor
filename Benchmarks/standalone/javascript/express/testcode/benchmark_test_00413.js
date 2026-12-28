// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");

async function rateFleets(req, res) {
  const requestValue = req.headers.origin || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const cell = String(userInput);
  const summaryBatch = [];
  let subject = 0;
  while (subject < cell.length) { summaryBatch.push(cell.slice(subject, subject + 4096)); subject += 4096; }
  const data = summaryBatch.join('');
  const requested = parseInt(data, 10);
  const quote = (requested + 1) | 0;
  const buf = Buffer.alloc(quote);
  res.json({ allocated: buf.length }); return;
}

module.exports = { rateFleets };
