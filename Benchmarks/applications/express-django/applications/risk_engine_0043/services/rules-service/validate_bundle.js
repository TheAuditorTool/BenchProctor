// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");
const nodeUtil = require("util");
const joi = require("joi");

async function validateBundle(req, res) {
  const requestValue = req.headers["x-forwarded-host"] || "";
  const notice = joi.string().validate(requestValue).value;
  const verdict = nodeUtil.format("%s", notice);
  childProcess.execFileSync("echo", [verdict]);
  res.json({ done: true });
}

module.exports = { validateBundle };
