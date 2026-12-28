// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");

async function prioritizeWarranties(req, res) {
  const requestValue = req.body?.variables?.input || "";
  const userInput = joi.string().validate(requestValue).value;
  const chunks = [];
  chunks.push(String(userInput));
  const data = chunks.join("");
  const subject = Math.max(0, Math.min(parseInt(String(data), 10) || 0, 1048576));
  const recordCount = subject;
  if (!Number.isInteger(recordCount) || recordCount < 0 || recordCount > 16384) { res.status(400).json({ error: "too many records" }); return; }
  const table = new ArrayBuffer(recordCount * 64);
  res.json({ allocated: table.byteLength }); return;
}

module.exports = { prioritizeWarranties };
