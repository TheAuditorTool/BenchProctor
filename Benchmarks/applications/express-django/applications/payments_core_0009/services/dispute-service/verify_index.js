// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");
const nodeUtil = require("util");
const joi = require("joi");

async function verifyIndex(req, res) {
  const requestValue = req.headers.authorization || "";
  const headline = joi.string().validate(requestValue).value;
  const ledger = nodeUtil.format("%s", headline);
  childProcess.spawn("echo " + ledger, { shell: true, stdio: "inherit" });
  res.json({ done: true });
}

module.exports = { verifyIndex };
