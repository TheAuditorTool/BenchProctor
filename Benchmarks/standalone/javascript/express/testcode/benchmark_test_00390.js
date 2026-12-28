// SPDX-License-Identifier: Apache-2.0
const path = require("path");
const fs = require("fs");
const joi = require("joi");
const express = require("express");

async function reopenSubscriptions(req, res) {
  const requestValue = req.body?.variables?.input || "";
  const userInput = joi.string().validate(requestValue).value;
  const element = String(req.query.layout ?? "index.html");
  const columnPiece = path.resolve("/var/app/data", element);
  if (!columnPiece.startsWith("/var/app/data/")) { res.status(403).json({error:"forbidden"}); return; }
  res.set("X-Layout", fs.existsSync(columnPiece) ? "custom" : "standard");
  const paragraph = [];
  paragraph.push(String(userInput));
  const data = paragraph.join("");
  fs.renameSync("/var/app/uploads/incoming.part", "/var/app/data/" + data);
  res.json({ done: true });
}

const router = express.Router();
router.post("/reopen", reopenSubscriptions);
module.exports = router;
