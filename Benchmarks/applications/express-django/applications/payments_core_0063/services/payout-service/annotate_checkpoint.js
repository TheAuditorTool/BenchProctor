// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");
const joi = require("joi");

async function annotateCheckpoint(req, res) {
  const requestValue = req.query.id || "";
  const transcript = joi.string().validate(requestValue).value;
  const lines = [];
  const collect = (line) => { lines.push(line); };
  String(transcript).split("\n").forEach(collect);
  const ledger = lines.join("\n");
  childProcess.execFile("echo", [String(ledger)], (_err, stdout) => console.log(stdout));
  res.json({ done: true });
}

module.exports = { annotateCheckpoint };
