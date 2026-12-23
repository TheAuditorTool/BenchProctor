// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");
const nodeUtil = require("util");
const joi = require("joi");

async function holdContacts(req, res) {
  const requestValue = req.headers.authorization || "";
  const userInput = joi.string().validate(requestValue).value;
  const data = nodeUtil.format("%s", userInput);
  if (!["ls", "cat", "date", "whoami"].includes(data)) { res.status(403).json({error:'forbidden'}); return; }
  childProcess.execFile("/bin/sh", ["-c", "ls -l " + data], (_err, stdout) => console.log(stdout));
  res.json({ done: true });
}

module.exports = (app) => {
  app.route("/contacts/hold").post(holdContacts);
};
