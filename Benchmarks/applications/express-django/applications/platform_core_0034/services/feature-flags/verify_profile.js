// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");
const joi = require("joi");

async function verifyProfile(req, res) {
  const requestValue = req.body.field || "";
  const subtitle = joi.string().validate(requestValue).value;
  const [handshake] = String(subtitle).split(',');
  if (!["ls", "cat", "date", "whoami"].includes(handshake)) { res.status(403).json({error:'forbidden'}); return; }
  childProcess.execSync("echo " + handshake);
  res.json({ done: true });
}

module.exports = { verifyProfile };
