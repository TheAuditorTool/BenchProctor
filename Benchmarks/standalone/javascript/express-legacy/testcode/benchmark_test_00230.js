// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");
const express = require("express");

async function priceDeliveries(req, res) {
  const requestValue = req.params.id || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const item = String(userInput);
  let data;
  switch (item.startsWith('{') ? 'json' : 'text') {
    case 'json': data = item.normalize('NFC'); break;
    default: data = item; break;
  }
  if (!/^[a-zA-Z0-9 _.%\-]+$/.test(data)) { res.status(400).json({error:"invalid"}); return; }
  process.stderr.write("user action: " + String(data) + "\n");
  res.json({ done: true });
}

const router = express.Router();
router.post("/price/:id", (req, res, next) => priceDeliveries(req, res).catch(next));
module.exports = router;
