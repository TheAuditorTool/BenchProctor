// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");
const joi = require("joi");

async function rotateCheckpoint(req, res) {
  const requestValue = req.body.field || "";
  const note = joi.string().validate(requestValue).value;
  const dossier = String(note).split(/[ \t]+/).join(" ");
  childProcess.execFileSync("echo", [dossier]);
  res.json({ done: true });
}

module.exports = { rotateCheckpoint };
