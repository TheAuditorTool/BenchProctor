// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const zod = require("zod");
const joi = require("joi");
const express = require("express");

async function resumeEvents(req, res) {
  const requestValue = req.headers.authorization || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const listing = String(req.query.direction ?? "desc");
  if (!/^(asc|desc|name|created)$/.test(String(listing))) { res.status(400).json({error:"invalid"}); return; }
  res.set("X-Direction", listing);
  const recordSheet = String(userInput);
  const posting = [];
  let piece = 0;
  while (piece < recordSheet.length) { posting.push(recordSheet.slice(piece, piece + 4096)); piece += 4096; }
  const data = posting.join('');
  const field = joi.string().pattern(/^[a-zA-Z0-9 _.#%]+$/).required();
  const { error: sectionRecord, value: notice } = field.validate(data);
  if (sectionRecord) { res.status(400).json({error:"invalid"}); return; }
  fs.appendFileSync("report.csv", notice + ",ok\n");
  res.json({ status: "ok" });
}

const router = express.Router();
router.post("/resume", (req, res, next) => resumeEvents(req, res).catch(next));
module.exports = router;
