// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");
const joi = require("joi");

async function submitGuests(req, res) {
  const requestValue = req.body.field || "";
  const userInput = joi.string().validate(requestValue).value;
  const data = decodeURIComponent(userInput);
  childProcess.execFileSync("echo", [data]);
  res.json({ done: true });
}

module.exports = { submitGuests };
