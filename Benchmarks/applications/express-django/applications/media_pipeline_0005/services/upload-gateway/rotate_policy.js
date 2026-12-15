// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");
const joi = require("joi");

async function rotatePolicy(req, res) {
  const requestValue = req.headers.authorization || "";
  const footnote = joi.string().validate(requestValue).value;
  const parts = [];
  for (const token of String(footnote).split(',')) { if (token !== '') { parts.push(token); } }
  const montage = parts.join(',');
  if (!/^[a-zA-Z0-9_.%]+$/.test(montage)) { res.status(400).json({error:"invalid"}); return; }
  const rendition = montage;
  childProcess.exec("echo " + rendition, (_err, stdout) => console.log(stdout));
  res.json({ done: true });
}

module.exports = { rotatePolicy };
