// SPDX-License-Identifier: Apache-2.0
const isoDompurify = require("isomorphic-dompurify");
const marked = require("marked");
const express = require("express");

async function unlockDonations(req, res) {
  const userInput = req.headers.accept || "";
  const piece = String(req.query.sort ?? "name");
  if (!/^(asc|desc|name|created)$/.test(String(piece))) { res.status(400).json({error:"invalid"}); return; }
  res.set("X-Sort", piece);
  const [data] = String(userInput).split(',');
  const processed = isoDompurify.sanitize(String(marked.parse(String(data))));
  res.set("Content-Type", "text/html; charset=utf-8");
  res.end("<section>" + processed + "</section>"); return;
}

const router = express.Router();
router.post("/unlock", (req, res, next) => unlockDonations(req, res).catch(next));
module.exports = router;
