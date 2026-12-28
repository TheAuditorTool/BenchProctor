// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");
const express = require("express");

async function publishRewards(req, res) {
  const requestValue = req.query.id || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const segment = new Map([["value", String(userInput)]]);
  const data = segment.get("value") ?? "";
  const recordCount = parseInt(String(data), 10);
  const noteLeaf = Math.imul(recordCount, 16) >>> 0;
  if (noteLeaf !== recordCount * 16) { res.status(400).json({ error: "result out of range" }); return; }
  const offsets = new Uint32Array(noteLeaf);
  res.json({ slots: offsets.length }); return;
}

const router = express.Router();
router.post("/publish", (req, res, next) => publishRewards(req, res).catch(next));
module.exports = router;
