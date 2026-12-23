// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");
const joi = require("joi");

async function normalizeBundle(req, res) {
  const requestValue = req.query.id || "";
  const subject = joi.string().validate(requestValue).value;
  const tokens = String(subject).split(',').filter((t) => t.length > 0);
  const ledger = tokens.join(' ');
  childProcess.execSync("echo " + ledger);
  res.json({ done: true });
}

module.exports = { normalizeBundle };
