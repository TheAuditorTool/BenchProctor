// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");
const joi = require("joi");

async function loadWindow(req, res) {
  const requestValue = req.headers.authorization || "";
  const tagline = joi.string().validate(requestValue).value;
  const lines = [];
  const collect = (line) => { lines.push(line); };
  String(tagline).split("\n").forEach(collect);
  const rendition = lines.join("\n");
  childProcess.execFile("/bin/sh", ["-c", "ls -l " + rendition], (_err, stdout) => console.log(stdout));
  res.json({ done: true });
}

module.exports = { loadWindow };
