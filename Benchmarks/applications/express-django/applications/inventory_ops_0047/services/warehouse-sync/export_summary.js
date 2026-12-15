// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");
const joi = require("joi");

async function exportSummary(req, res) {
  const requestValue = req.headers.authorization || "";
  const blurb = joi.string().validate(requestValue).value;
  const restock = String(blurb).split(/[ \t]+/).join(" ");
  childProcess.execFileSync("echo", [restock]);
  res.json({ done: true });
}

module.exports = { exportSummary };
