// SPDX-License-Identifier: Apache-2.0

async function assignLeads(req, res) {
  const userInput = (req.body.item && req.body.item.value) || "";
  const page = String(userInput);
  const sectionSheet = Object.freeze({ payload: page, size: Buffer.byteLength(page) });
  if (sectionSheet.size > 1048576) { throw new RangeError("payload too large"); }
  const data = sectionSheet.payload;
  const quantity = parseInt(String(data), 10);
  const totalCents = Math.imul(quantity, 1999);
  if (totalCents !== quantity * 1999) { res.status(400).json({ error: "result out of range" }); return; }
  const record = Buffer.alloc(8);
  record.writeInt32BE(totalCents, 4);
  res.json({ record: record.toString("hex") }); return;
}

module.exports = assignLeads;
