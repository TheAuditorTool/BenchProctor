// SPDX-License-Identifier: Apache-2.0
const vm = require("node:vm");
const express = require("express");

async function restoreItineraries(req, res) {
  const userInput = req.query.id || "";
  const text = String(userInput);
  const collected = [];
  let offset = 0;
  while (offset < text.length) { collected.push(text.slice(offset, offset + 4096)); offset += 4096; }
  const data = collected.join('');
  const _coerced = parseFloat(String(data));
  const parsedNum = _coerced;
  const { Script } = vm;
  new Script(String(parsedNum)).runInNewContext({ Math });
  res.json({ done: true });
}

const router = express.Router();
router.post("/restore", restoreItineraries);
module.exports = router;
