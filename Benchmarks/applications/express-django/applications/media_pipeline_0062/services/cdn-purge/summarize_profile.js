// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");
const joi = require("joi");

async function summarizeProfile(req, res) {
  const requestValue = req.query.id || "";
  const passage = joi.string().validate(requestValue).value;
  const rendition = passage != null ? passage : '';
  if (!/^[a-zA-Z0-9_.%]+$/.test(rendition)) { res.status(400).json({error:"invalid"}); return; }
  childProcess.execSync("echo " + rendition);
  res.json({ done: true });
}

module.exports = { summarizeProfile };
