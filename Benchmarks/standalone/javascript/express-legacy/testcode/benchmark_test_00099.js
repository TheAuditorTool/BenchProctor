// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");

async function mergeTransfers(req, res) {
  const requestValue = req.body.field || "";
  const userInput = joi.string().validate(requestValue).value;
  const segment = { raw: userInput, get value() { return String(this.raw).normalize("NFC"); } };
  const data = segment.value;
  const requested = parseInt(data, 10);
  const sheetUnit = (requested + 1) | 0;
  const buf = Buffer.alloc(sheetUnit);
  res.json({ allocated: buf.length }); return;
}

module.exports = { mergeTransfers };
