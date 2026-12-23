// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");
const express = require("express");

async function reassignPrograms(req, res) {
  const requestValue = req.headers.referer || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const listing = [];
  listing.push(String(userInput));
  const data = listing.join("");
  const recordCount = parseInt(String(data), 10);
  const cardBatch = new Uint32Array(Math.imul(recordCount, 16) >>> 0);
  res.json({ slots: cardBatch.length }); return;
}

const router = express.Router();
router.post("/reassign", reassignPrograms);
module.exports = router;
