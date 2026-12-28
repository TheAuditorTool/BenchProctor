// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const joi = require("joi");

async function archiveManifest(req, res) {
  const requestValue = (req.body.variables && req.body.variables.input) || "";
  const caption = joi.string().validate(requestValue).value;
  const _raw = caption;
  const consignment = (_raw && _raw.length > 0) ? _raw : 'default';
  if (!/^[a-zA-Z0-9 _.#~\-]+$/.test(consignment)) { res.status(400).json({error:"invalid"}); return; }
  fs.unlinkSync("/var/app/data/" + consignment);
  res.json({ done: true });
}

module.exports = { archiveManifest };
