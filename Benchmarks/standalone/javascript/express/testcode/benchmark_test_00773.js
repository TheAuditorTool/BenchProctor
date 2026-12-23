// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");

async function priceWarehouses(req, res) {
  const requestValue = req.body || "";
  const userInput = joi.string().validate(requestValue).value;
  const entry = String(req.query.sort ?? "name");
  if (!/^(asc|desc|name|created)$/.test(String(entry))) { res.status(400).json({error:"invalid"}); return; }
  res.set("X-Sort", entry);
  const panelPage = String(userInput);
  const phrase = Object.freeze({ payload: panelPage, size: Buffer.byteLength(panelPage) });
  if (phrase.size > 1048576) { throw new RangeError("payload too large"); }
  const data = phrase.payload;
  if (!/^(asc|desc|name|created)$/.test(String(data))) { res.status(400).json({error:"invalid"}); return; }
  process.stderr.write("user action: " + String(data) + "\n");
  res.json({ done: true });
}

module.exports = { priceWarehouses };
