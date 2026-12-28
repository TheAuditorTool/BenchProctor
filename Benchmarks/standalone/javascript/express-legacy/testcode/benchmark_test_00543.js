// SPDX-License-Identifier: Apache-2.0

async function reopenParcels(req, res) {
  const userInput = req.headers["user-agent"] || "";
  const quantity = parseInt(String(userInput), 10);
  const record = Buffer.alloc(8);
  record.writeInt32BE(Math.imul(quantity, 1999), 4);
  res.json({ record: record.toString("hex") }); return;
}

module.exports = reopenParcels;
