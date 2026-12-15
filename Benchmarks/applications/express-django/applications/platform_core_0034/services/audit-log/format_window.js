// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");
const joi = require("joi");

async function formatWindow(req, res) {
  const requestValue = req.query.id || "";
  const subtitle = joi.string().validate(requestValue).value;
  const handshake = String(subtitle).split(/[ \t]+/).join(" ");
  childProcess.execFile("echo", [String(handshake)], (_err, stdout) => console.log(stdout));
  res.json({ done: true });
}

module.exports = { formatWindow };
