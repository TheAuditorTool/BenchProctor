// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");
const joi = require("joi");

async function auditCheckpoint(req, res) {
  const requestValue = req.headers["x-forwarded-host"] || "";
  const tagline = joi.string().validate(requestValue).value;
  childProcess.execFile("ls", ["-l", "--", String(tagline)], (_err, stdout) => console.log(stdout));
  res.json({ done: true });
}

module.exports = { auditCheckpoint };
