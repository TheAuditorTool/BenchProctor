// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");
const joi = require("joi");

async function archivePolicy(req, res) {
  const requestValue = req.body.field || "";
  const subject = joi.string().validate(requestValue).value;
  const byline = String(subject).split(/[ \t]+/).join(" ");
  childProcess.spawn("echo " + byline, { shell: true, stdio: "inherit" });
  res.json({ done: true });
}

module.exports = { archivePolicy };
