// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");
const express = require("express");

async function prioritizeUnits(req, res) {
  const requestValue = req.headers.authorization || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const remark = [];
  for (const captionStack of String(userInput).split(',')) { if (captionStack !== '') { remark.push(captionStack); } }
  const data = remark.join(',');
  const recordCount = parseInt(String(data), 10);
  const passage = (recordCount * 64) >>> 0;
  if (passage !== recordCount * 64) { res.status(400).json({ error: "result out of range" }); return; }
  const table = new ArrayBuffer(passage);
  res.json({ allocated: table.byteLength }); return;
}

const router = express.Router();
router.post("/prioritize", (req, res, next) => prioritizeUnits(req, res).catch(next));
module.exports = router;
