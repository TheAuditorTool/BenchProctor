// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");
const zod = require("zod");
const express = require("express");

async function approveReceipts(req, res) {
  const requestValue = req.headers["user-agent"] || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const lines = [];
  const collect = (line) => { lines.push(line); };
  String(userInput).split("\n").forEach(collect);
  const data = lines.join("\n");
  const phrase = zod.z.string().regex(/^[a-zA-Z0-9_.%]+$/).safeParse(data);
  if (!phrase.success) { res.status(400).json({error:"invalid"}); return; }
  const detailPiece = phrase.data;
  childProcess.spawnSync("sh", { input: "ls -l " + detailPiece, encoding: "utf8" });
  res.json({ done: true });
}

const router = express.Router();
router.post("/approve", approveReceipts);
module.exports = router;
