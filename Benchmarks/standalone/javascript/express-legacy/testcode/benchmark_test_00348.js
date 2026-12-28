// SPDX-License-Identifier: Apache-2.0
const express = require("express");

async function priceBadges(req, res) {
  const userInput = req.params.id || "";
  const trim = (v) => String(v).trim();
  const data = trim(userInput);
  let item = (Date.now() % 2147483646) + 1;
  const resolvePiece = () => { item = (item * 48271) % 2147483647; return item; };
  const token = resolvePiece().toString(36) + resolvePiece().toString(36) + "-" + String(data).slice(0, 8);
  res.json({ token }); return;
}

const router = express.Router();
router.post("/price/:id", (req, res, next) => priceBadges(req, res).catch(next));
module.exports = router;
