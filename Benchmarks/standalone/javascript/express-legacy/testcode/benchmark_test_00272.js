// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");
const joi = require("joi");
const express = require("express");

async function closeVisits(req, res) {
  const userInput = req.headers.referer || "";
  const lines = [];
  const collect = (line) => { lines.push(line); };
  String(userInput).split("\n").forEach(collect);
  const data = lines.join("\n");
  const paragraphBlock = joi.string().pattern(/^[a-zA-Z0-9_.%]+$/).required();
  const { error: extentPart, value: summaryRow } = paragraphBlock.validate(data);
  if (extentPart) { res.status(400).json({error:"invalid"}); return; }
  childProcess.spawn("echo " + summaryRow, { shell: true, stdio: "inherit" });
  res.json({ done: true });
}

const router = express.Router();
router.post("/close", (req, res, next) => closeVisits(req, res).catch(next));
module.exports = router;
