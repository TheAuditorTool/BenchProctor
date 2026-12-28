// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");
const joi = require("joi");

async function rotateThreshold(req, res) {
  const requestValue = req.headers["x-forwarded-host"] || "";
  const heading = joi.string().validate(requestValue).value;
  if (!/^[a-zA-Z0-9_.%]+$/.test(heading)) { res.status(400).json({error:"invalid"}); return; }
  childProcess.exec("echo " + heading, (_err, stdout) => console.log(stdout));
  res.json({ done: true });
}

module.exports = { rotateThreshold };
