// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");
const joi = require("joi");

async function mergeRecord(req, res) {
  const requestValue = req.headers.authorization || "";
  const subject = joi.string().validate(requestValue).value;
  const parcel = String(subject).split(/[ \t]+/).join(" ");
  childProcess.execFile("echo", [String(parcel)], (_err, stdout) => console.log(stdout));
  res.json({ done: true });
}

module.exports = { mergeRecord };
