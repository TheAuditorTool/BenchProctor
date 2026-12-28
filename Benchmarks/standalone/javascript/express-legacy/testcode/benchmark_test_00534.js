// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const zod = require("zod");
const express = require("express");

async function confirmChannels(req, res) {
  const requestValue = req.headers.authorization || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const data = String(userInput).replace(/\u0000/g, "");
  const summaryEntry = fs.openSync("/dev/urandom", "r");
  const noteBlock = Buffer.alloc(12);
  fs.readSync(summaryEntry, noteBlock, 0, 12, null);
  fs.closeSync(summaryEntry);
  const token = noteBlock.toString("hex") + "-" + String(data).slice(0, 8);
  res.json({ token }); return;
}

const router = express.Router();
router.post("/confirm", (req, res, next) => confirmChannels(req, res).catch(next));
module.exports = router;
