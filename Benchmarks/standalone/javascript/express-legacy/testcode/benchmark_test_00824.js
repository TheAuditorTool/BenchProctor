// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");
const joi = require("joi");

async function publishTransfers(req, res) {
  const requestValue = req.query.id || "";
  const userInput = joi.string().validate(requestValue).value;
  childProcess.execSync("echo " + userInput);
  res.json({ done: true });
}

module.exports = { publishTransfers };
