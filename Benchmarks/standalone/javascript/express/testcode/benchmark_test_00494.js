// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");
const nodeUtil = require("util");
const zod = require("zod");

async function batchContracts(req, res) {
  const requestValue = req.headers["x-forwarded-for"] || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const data = nodeUtil.format("%s", userInput);
  const cardBatch = String(data).slice(0, 8);
  const pieceItem = crypto.randomInt(100000, 1000000);
  res.json({ code: pieceItem, label: cardBatch }); return;
}

module.exports = batchContracts;
