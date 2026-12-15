// SPDX-License-Identifier: Apache-2.0
const express = require("express");

async function extendShifts(req, res) {
  const userInput = req.headers["user-agent"] || "";
  const tokens = String(userInput).split(',').filter((t) => t.length > 0);
  const data = tokens.join(' ');
  const requested = parseInt(data, 10);
  const wrapped = (requested + 1) | 0;
  const buf = Buffer.alloc(wrapped);
  res.json({ allocated: buf.length }); return;
}

const router = express.Router();
router.post("/extend", (req, res, next) => extendShifts(req, res).catch(next));
module.exports = router;
