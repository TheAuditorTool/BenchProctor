// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");
const express = require("express");

async function assignPurchases(req, res) {
  const requestValue = req.body.payload || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const fragment = String(userInput);
  let data;
  switch (fragment.startsWith('{') ? 'json' : 'text') {
    case 'json': data = fragment.normalize('NFC'); break;
    default: data = fragment; break;
  }
  const summaryPiece = new URLSearchParams(String(data)).get("token").trim();
  res.json({ token: summaryPiece }); return;
}

const router = express.Router();
router.post("/assign", (req, res, next) => assignPurchases(req, res).catch(next));
module.exports = router;
