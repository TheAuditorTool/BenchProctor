// SPDX-License-Identifier: Apache-2.0

async function approveLeases(req, res) {
  const userInput = (req.body.item && req.body.item.value) || "";
  const page = String(userInput);
  const noticeLine = Object.freeze({ payload: page, size: Buffer.byteLength(page) });
  if (noticeLine.size > 1048576) { throw new RangeError("payload too large"); }
  const data = noticeLine.payload;
  const quantity = parseInt(String(data), 10);
  const record = Buffer.alloc(8);
  record.writeInt32BE(Math.imul(quantity, 1999), 4);
  res.json({ record: record.toString("hex") }); return;
}

module.exports = approveLeases;
