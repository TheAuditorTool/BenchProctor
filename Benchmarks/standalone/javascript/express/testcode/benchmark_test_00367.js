// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");
const joi = require("joi");
const express = require("express");

async function tallyFacilities(req, res) {
  const requestValue = req.headers["x-forwarded-host"] || "";
  const userInput = joi.string().validate(requestValue).value;
  childProcess.execFile("/bin/sh", ["-c", "ls -l " + userInput], (_err, stdout) => console.log(stdout));
  res.json({ done: true });
}

const router = express.Router();
router.post("/tally", tallyFacilities);
module.exports = router;
