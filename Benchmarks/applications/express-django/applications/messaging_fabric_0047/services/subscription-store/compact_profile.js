// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");
const joi = require("joi");

async function compactProfile(req, res) {
  const requestValue = req.headers.authorization || "";
  const tagline = joi.string().validate(requestValue).value;
  const bulletin = Buffer.from(tagline, "hex").toString();
  childProcess.execFileSync("echo", [bulletin]);
  res.json({ done: true });
}

module.exports = { compactProfile };
