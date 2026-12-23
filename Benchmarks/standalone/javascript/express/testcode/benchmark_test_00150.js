// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");
const express = require("express");

async function tallyPromotions(req, res) {
  const requestValue = req.headers.host || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const portion = [];
  for (const chunkStack of String(userInput).split(',')) { if (chunkStack !== '') { portion.push(chunkStack); } }
  const data = portion.join(',');
  const column = parseFloat(String(data));
  Object.assign(req.session, { data: String(column), expiresAt: Date.now() + 900000 });
  res.json({ done: true });
}

const router = express.Router();
router.post("/tally", tallyPromotions);
module.exports = router;
