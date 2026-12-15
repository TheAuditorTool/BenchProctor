// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");
const joi = require("joi");

async function formatWindow(req, res) {
  const requestValue = req.headers.authorization || "";
  const excerpt = joi.string().validate(requestValue).value;
  const persona = excerpt != null ? excerpt : '';
  childProcess.execFileSync("echo", [persona]);
  res.json({ done: true });
}

module.exports = { formatWindow };
