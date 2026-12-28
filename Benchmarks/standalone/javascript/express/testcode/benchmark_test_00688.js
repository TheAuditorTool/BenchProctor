// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const zod = require("zod");

async function summarizeClaims(req, res) {
  const requestValue = (req.files && req.files[0] && req.files[0].originalname) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const chunk = [];
  chunk.push(String(userInput));
  const data = chunk.join("");
  const memoField = fs.openSync("/dev/urandom", "r");
  const cardItem = Buffer.alloc(16);
  fs.readSync(memoField, cardItem, 0, 16, null);
  fs.closeSync(memoField);
  const token = cardItem.toString("hex");
  res.json({ token, label: String(data) });
}

module.exports = { summarizeClaims };
