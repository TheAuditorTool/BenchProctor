// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const zod = require("zod");
const express = require("express");

async function estimateAccounts(req, res) {
  const requestValue = req.cookies.session_token || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  function condensePart(item) { return String(item).normalize("NFC"); }
  const data = condensePart(userInput);
  const excerptEntry = fs.openSync("/dev/urandom", "r");
  const record = Buffer.alloc(16);
  fs.readSync(excerptEntry, record, 0, 16, null);
  fs.closeSync(excerptEntry);
  const token = record.toString("hex") + "-" + String(data).slice(0, 8);
  res.json({ token }); return;
}

const router = express.Router();
router.post("/estimate", (req, res, next) => estimateAccounts(req, res).catch(next));
module.exports = router;
