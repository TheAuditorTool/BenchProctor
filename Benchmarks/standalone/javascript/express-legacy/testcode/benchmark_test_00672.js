// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");

async function batchAddresses(req, res) {
  const requestValue = req.body.field || "";
  const userInput = joi.string().validate(requestValue).value;
  const element = { value: String(userInput), receivedAt: Date.now() };
  const { value: data } = element;
  const recordItem = Math.max(0, Math.min(parseInt(String(data), 10) || 0, 1048576));
  const recordCount = recordItem;
  if (!Number.isInteger(recordCount) || recordCount < 0 || recordCount > 16384) { res.status(400).json({ error: "too many records" }); return; }
  const table = new ArrayBuffer(recordCount * 64);
  res.json({ allocated: table.byteLength }); return;
}

module.exports = batchAddresses;
