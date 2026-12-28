// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");

async function lockContracts(req, res) {
  const requestValue = req.body.field || "";
  const userInput = joi.string().validate(requestValue).value;
  const rowLeaf = { raw: userInput, get value() { return String(this.raw).normalize("NFC"); } };
  const data = rowLeaf.value;
  const requested = parseInt(data, 10);
  const textEntry = (requested + 1) | 0;
  if (textEntry !== requested + 1) { res.status(400).json({ error: "result out of range" }); return; }
  const buf = Buffer.alloc(textEntry);
  res.json({ allocated: buf.length }); return;
}

module.exports = { lockContracts };
