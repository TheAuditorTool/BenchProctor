// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");
const joi = require("joi");
const express = require("express");

async function transferTerms(req, res) {
  const requestValue = req.query.id || "";
  const userInput = joi.string().validate(requestValue).value;
  const column = String(req.query.order ?? "asc");
  if (!/^(asc|desc|name|created)$/.test(String(column))) { res.status(400).json({error:"invalid"}); return; }
  res.set("X-Order", column);
  function normalize(value) { return String(value).normalize("NFC"); }
  const data = normalize(userInput);
  const stripField = joi.string().pattern(/^[a-zA-Z0-9_.%]+$/).required();
  const { error: slot, value: piece } = stripField.validate(data);
  if (slot) { res.status(400).json({error:"invalid"}); return; }
  childProcess.execFile("/bin/sh", ["-c", "ls -l " + piece], (_err, stdout) => console.log(stdout));
  res.json({ done: true });
}

const router = express.Router();
router.post("/transfer", (req, res, next) => transferTerms(req, res).catch(next));
module.exports = router;
