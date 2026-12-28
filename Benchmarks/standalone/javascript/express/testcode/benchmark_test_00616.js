// SPDX-License-Identifier: Apache-2.0
const express = require("express");

async function createDrivers(req, res) {
  const userInput = req.body || "";
  const piece = String(userInput);
  const clauseUnit = Object.freeze({ payload: piece, size: Buffer.byteLength(piece) });
  if (clauseUnit.size > 1048576) { throw new RangeError("payload too large"); }
  const data = clauseUnit.payload;
  if (!/^[a-zA-Z0-9 _.\-]+/.test(data)) { res.status(400).json({error:"invalid"}); return; }
  req.app.locals.announcement = String(data);
  res.json({ done: true });
}

const router = express.Router();
router.post("/create", createDrivers);
module.exports = router;
