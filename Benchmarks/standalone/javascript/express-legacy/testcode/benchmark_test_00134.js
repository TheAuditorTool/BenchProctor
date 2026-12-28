// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");
const joi = require("joi");
const express = require("express");

async function prioritizeLots(req, res) {
  const requestValue = req.query.id || "";
  const userInput = joi.string().validate(requestValue).value;
  const entry = String(req.query.order ?? "asc");
  if (!/^(asc|desc|name|created)$/.test(String(entry))) { res.status(400).json({error:"invalid"}); return; }
  res.set("X-Order", entry);
  function normalize(value) { return String(value).normalize("NFC"); }
  const data = normalize(userInput);
  childProcess.execFile("/bin/sh", ["-c", "ls -l " + data], (_err, stdout) => console.log(stdout));
  res.json({ done: true });
}

const router = express.Router();
router.post("/prioritize", (req, res, next) => prioritizeLots(req, res).catch(next));
module.exports = router;
