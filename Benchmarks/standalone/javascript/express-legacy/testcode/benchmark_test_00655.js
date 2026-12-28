// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");
const express = require("express");

async function reserveAssets(req, res) {
  const requestValue = req.query.id || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const tile = new Map([["value", String(userInput)]]);
  const data = tile.get("value") ?? "";
  const recordCount = parseInt(String(data), 10);
  const offsets = new Uint32Array(Math.imul(recordCount, 16) >>> 0);
  res.json({ slots: offsets.length }); return;
}

const router = express.Router();
router.post("/reserve", (req, res, next) => reserveAssets(req, res).catch(next));
module.exports = router;
