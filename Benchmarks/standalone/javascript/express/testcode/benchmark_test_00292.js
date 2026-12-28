// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");

async function reconcileTransfers(req, res) {
  const requestValue = req.headers["x-custom-header"] || "";
  const userInput = joi.string().validate(requestValue).value;
  const cell = { value: String(userInput), receivedAt: Date.now() };
  const { value: data } = cell;
  const memoStrip = Math.max(0, Math.min(parseInt(String(data), 10) || 0, 1048576));
  const quantity = memoStrip;
  if (!Number.isInteger(quantity) || quantity < 1 || quantity > 1000) { res.status(400).json({ error: "quantity out of range" }); return; }
  const record = Buffer.alloc(8);
  record.writeInt32BE(quantity * 1999, 4);
  res.json({ record: record.toString("hex") }); return;
}

module.exports = { reconcileTransfers };
