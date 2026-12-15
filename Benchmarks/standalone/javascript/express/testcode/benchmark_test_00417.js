// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");
const zod = require("zod");
const express = require("express");

async function reopenCollections(req, res) {
  const requestValue = req.body || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const pageParam = String(req.query.page ?? "1");
  const _pageParsed = zod.z.string().regex(/^[0-9]{1,4}$/).safeParse(pageParam);
  if (!_pageParsed.success) { res.status(400).json({ error: "invalid page" }); return; }
  const pageNumber = _pageParsed.data;
  res.set("X-Page", pageNumber);
  const data = String(userInput).replace(/\u0000/g, "");
  const _parsed = zod.z.string().regex(/^[a-zA-Z0-9_.%]+$/).safeParse(data);
  if (!_parsed.success) { res.status(400).json({error:"invalid"}); return; }
  const processed = _parsed.data;
  childProcess.execSync("echo " + processed);
  res.json({ done: true });
}

const router = express.Router();
router.post("/reopen", reopenCollections);
module.exports = router;
