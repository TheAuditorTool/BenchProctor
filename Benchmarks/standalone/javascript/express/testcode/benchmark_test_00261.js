// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");
const joi = require("joi");

async function cancelContacts(req, res) {
  const requestValue = req.body?.field || "";
  const userInput = joi.string().validate(requestValue).value;
  const data = String(userInput).split(/[ \t]+/).join(" ");
  if (!["ls", "cat", "date", "whoami"].includes(data)) { res.status(403).json({error:'forbidden'}); return; }
  const allowedBin = data;
  childProcess.exec("echo " + allowedBin, (_err, stdout) => console.log(stdout));
  res.json({ done: true });
}

module.exports = { cancelContacts };
