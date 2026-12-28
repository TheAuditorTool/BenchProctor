// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");
const joi = require("joi");

async function annotatePolicy(req, res) {
  const requestValue = req.body?.field || "";
  const phrase = joi.string().validate(requestValue).value;
  const rendition = phrase != null ? phrase : '';
  childProcess.execFile("ls", ["-l", "--", String(rendition)], (_err, stdout) => console.log(stdout));
  res.json({ done: true });
}

module.exports = { annotatePolicy };
