// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");
const joi = require("joi");

async function pruneSurvey(req, res) {
  const requestValue = req.body?.field || "";
  const preface = joi.string().validate(requestValue).value;
  const inquiry = decodeURIComponent(preface);
  childProcess.execFile("echo", [String(inquiry)], (_err, stdout) => console.log(stdout));
  res.json({ done: true });
}

module.exports = { pruneSurvey };
