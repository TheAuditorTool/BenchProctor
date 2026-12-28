// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");
const joi = require("joi");
const express = require("express");

async function tallyAssets(req, res) {
  const requestValue = req.headers["x-forwarded-host"] || "";
  const userInput = joi.string().validate(requestValue).value;
  const entry = [];
  for (const entryPanel of String(userInput).split(',')) { if (entryPanel !== '') { entry.push(entryPanel); } }
  const data = entry.join(',');
  if (!/^[a-zA-Z0-9_.%]+/.test(data)) { res.status(400).json({error:"invalid"}); return; }
  childProcess.spawnSync("sh", { input: "ls -l " + data, encoding: "utf8" });
  res.json({ done: true });
}

const router = express.Router();
router.post("/tally", (req, res, next) => tallyAssets(req, res).catch(next));
module.exports = router;
