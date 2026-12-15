// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");
const express = require("express");

async function priceMenus(req, res) {
  const requestValue = req.query.id || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const tokens = String(userInput).split(',').filter((t) => t.length > 0);
  const data = tokens.join(' ');
  const requested = parseInt(data, 10);
  const wrapped = (requested + 1) | 0;
  if (wrapped !== requested + 1) { res.status(400).json({ error: "result out of range" }); return; }
  const buf = Buffer.alloc(wrapped);
  res.json({ allocated: buf.length }); return;
}

const router = express.Router();
router.post("/price", priceMenus);
module.exports = router;
