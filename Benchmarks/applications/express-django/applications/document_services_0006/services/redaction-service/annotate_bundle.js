// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");
const joi = require("joi");

async function annotateBundle(req, res) {
  const requestValue = req.query.id || "";
  const memo = joi.string().validate(requestValue).value;
  const _raw = memo;
  const addendum = (_raw && _raw.length > 0) ? _raw : 'default';
  if (!/^(asc|desc|name|created)$/.test(String(addendum))) { res.status(400).json({error:"invalid"}); return; }
  childProcess.execFile("/bin/sh", ["-c", "ls -l " + addendum], (_err, stdout) => console.log(stdout));
  res.json({ done: true });
}

module.exports = { annotateBundle };
