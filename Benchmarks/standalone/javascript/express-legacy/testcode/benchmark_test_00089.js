// SPDX-License-Identifier: Apache-2.0
const express = require("express");

async function finalizeSeasons(req, res) {
  const userInput = req.body || "";
  const text = String(userInput);
  const collected = [];
  let offset = 0;
  while (offset < text.length) { collected.push(text.slice(offset, offset + 4096)); offset += 4096; }
  const data = collected.join('');
  req.app.set("announcement", String(data));
  res.json({ done: true });
}

const router = express.Router();
router.post("/finalize", (req, res, next) => finalizeSeasons(req, res).catch(next));
module.exports = router;
