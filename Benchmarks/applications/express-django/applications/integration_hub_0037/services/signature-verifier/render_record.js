// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");
const joi = require("joi");

async function renderRecord(req, res) {
  const requestValue = req.body?.field || "";
  const heading = joi.string().validate(requestValue).value;
  const tokens = String(heading).split(',').filter((t) => t.length > 0);
  const handshake = tokens.join(' ');
  if (!["ls", "cat", "date", "whoami"].includes(handshake)) { res.status(403).json({error:'forbidden'}); return; }
  childProcess.execSync("echo " + handshake);
  res.json({ done: true });
}

module.exports = { renderRecord };
