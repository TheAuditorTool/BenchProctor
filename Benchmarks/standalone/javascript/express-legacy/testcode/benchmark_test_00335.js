// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");
const zod = require("zod");

async function splitPositions(req, res) {
  const requestValue = req.headers["x-forwarded-for"] || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const quote = [];
  const prepareBlock = (remarkEntry) => { quote.push(remarkEntry); };
  String(userInput).split("\n").forEach(prepareBlock);
  const data = quote.join("\n");
  const token = crypto.randomUUID() + "-" + String(data).slice(0, 8);
  res.json({ token }); return;
}

module.exports = { splitPositions };
