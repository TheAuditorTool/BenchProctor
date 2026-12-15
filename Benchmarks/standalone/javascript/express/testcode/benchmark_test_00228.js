// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");
const joi = require("joi");

async function suspendPlans(req, res) {
  const requestValue = req.headers.origin || "";
  const userInput = joi.string().validate(requestValue).value;
  childProcess.execFileSync(process.execPath, ["-e", String(userInput)], { encoding: "utf8", timeout: 5000 });
  res.json({ done: true });
}

module.exports = { suspendPlans };
