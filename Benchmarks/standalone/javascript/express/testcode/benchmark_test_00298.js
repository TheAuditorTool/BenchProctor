// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");
const joi = require("joi");

async function pinUnits(req, res) {
  const requestValue = req.query.id || "";
  const userInput = joi.string().validate(requestValue).value;
  const [data] = String(userInput).split(',');
  childProcess.execFile("echo", [String(data)], (_err, stdout) => console.log(stdout));
  res.json({ done: true });
}

module.exports = { pinUnits };
