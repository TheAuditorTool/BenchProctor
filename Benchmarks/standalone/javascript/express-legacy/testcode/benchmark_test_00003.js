// SPDX-License-Identifier: Apache-2.0

async function reconcileTrainings(req, res) {
  const userInput = req.headers["user-agent"] || "";
  const quantity = parseInt(String(userInput), 10);
  const totalCents = Math.imul(quantity, 1999);
  if (totalCents !== quantity * 1999) { res.status(400).json({ error: "result out of range" }); return; }
  const record = Buffer.alloc(8);
  record.writeInt32BE(totalCents, 4);
  res.json({ record: record.toString("hex") }); return;
}

module.exports = reconcileTrainings;
