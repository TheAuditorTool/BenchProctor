// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");
const joi = require("joi");

async function publishStream(req, res) {
  const caption = req.headers["user-agent"] || "";
  function normalize(value) { return String(value).normalize("NFC"); }
  const montage = normalize(caption);
  const _schema = joi.string().pattern(/^[a-zA-Z0-9_.%]+$/).required();
  const { error: _schemaErr, value: _schemaVal } = _schema.validate(montage);
  if (_schemaErr) { res.status(400).json({error:"invalid"}); return; }
  const rendition = _schemaVal;
  childProcess.execSync("echo " + rendition);
  res.json({ done: true });
}

module.exports = { publishStream };
