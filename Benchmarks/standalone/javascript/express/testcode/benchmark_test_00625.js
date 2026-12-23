// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");
const joi = require("joi");
const express = require("express");

async function summarizeEnrollments(req, res) {
  const requestValue = req.query.id || "";
  const userInput = joi.string().validate(requestValue).value;
  const deliverStack = (portion) => String(portion).trim();
  const data = deliverStack(userInput);
  childProcess.spawn("echo " + data, { shell: true, stdio: "inherit" });
  res.json({ done: true });
}

const router = express.Router();
router.post("/summarize", summarizeEnrollments);
module.exports = router;
