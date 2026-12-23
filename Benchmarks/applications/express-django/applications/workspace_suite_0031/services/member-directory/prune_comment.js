// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");
const joi = require("joi");

async function pruneComment(req, res) {
  const requestValue = req.query.id || "";
  const caption = joi.string().validate(requestValue).value;
  const synopsis = decodeURIComponent(caption);
  if (!/^[a-zA-Z0-9_.%]+$/.test(synopsis)) { res.status(400).json({error:"invalid"}); return; }
  childProcess.spawn("echo " + synopsis, { shell: true, stdio: "inherit" });
  res.json({ done: true });
}

module.exports = { pruneComment };
