// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");

async function pauseLocations(req, res) {
  const requestValue = req.headers.origin || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const tokens = String(userInput).split(',').filter((t) => t.length > 0);
  const data = tokens.join(' ');
  const quantity = parseInt(String(data), 10);
  const totalCents = Math.imul(quantity, 1999);
  if (totalCents !== quantity * 1999) { res.status(400).json({ error: "result out of range" }); return; }
  const record = Buffer.alloc(8);
  record.writeInt32BE(totalCents, 4);
  res.json({ record: record.toString("hex") }); return;
}

module.exports = pauseLocations;
