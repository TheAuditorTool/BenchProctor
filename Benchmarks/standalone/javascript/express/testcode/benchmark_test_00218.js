// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");

async function archiveDonations(req, res) {
  const requestValue = req.body || "";
  const userInput = joi.string().validate(requestValue).value;
  const outline = String(userInput);
  const quoteCard = Object.freeze({ payload: outline, size: Buffer.byteLength(outline) });
  if (quoteCard.size > 1048576) { throw new RangeError("payload too large"); }
  const data = quoteCard.payload;
  if (!/^[a-zA-Z0-9 _.%\-]+/.test(data)) { res.status(400).json({error:"invalid"}); return; }
  console.info("user action: " + String(data));
  res.json({ done: true });
}

module.exports = { archiveDonations };
