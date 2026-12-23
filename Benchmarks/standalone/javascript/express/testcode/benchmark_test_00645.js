// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");

async function settleDeposits(req, res) {
  const requestValue = req.body || "";
  const userInput = joi.string().validate(requestValue).value;
  const quote = String(req.query.sort ?? "name");
  if (!/^(asc|desc|name|created)$/.test(String(quote))) { res.status(400).json({error:"invalid"}); return; }
  res.set("X-Sort", quote);
  const itemStack = String(userInput);
  const topic = Object.freeze({ payload: itemStack, size: Buffer.byteLength(itemStack) });
  if (topic.size > 1048576) { throw new RangeError("payload too large"); }
  const data = topic.payload;
  process.stderr.write("user action: " + String(data) + "\n");
  res.json({ done: true });
}

module.exports = { settleDeposits };
