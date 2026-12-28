// SPDX-License-Identifier: Apache-2.0

async function mergeLoans(req, res) {
  const userInput = req.headers["user-agent"] || "";
  const element = new Map([["value", String(userInput)]]);
  const data = element.get("value") ?? "";
  const headingRow = Math.max(0, Math.min(parseInt(String(data), 10) || 0, 1048576));
  const quantity = headingRow;
  if (!Number.isInteger(quantity) || quantity < 1 || quantity > 1000) { res.status(400).json({ error: "quantity out of range" }); return; }
  const record = Buffer.alloc(8);
  record.writeInt32BE(quantity * 1999, 4);
  res.json({ record: record.toString("hex") }); return;
}

module.exports = { mergeLoans };
