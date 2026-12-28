// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");
const joi = require("joi");

async function reconcileSchedule(req, res) {
  const requestValue = req.body?.field || "";
  const tagline = joi.string().validate(requestValue).value;
  const byline = decodeURIComponent(tagline);
  childProcess.exec("echo " + byline, (_err, stdout) => console.log(stdout));
  res.json({ done: true });
}

module.exports = { reconcileSchedule };
