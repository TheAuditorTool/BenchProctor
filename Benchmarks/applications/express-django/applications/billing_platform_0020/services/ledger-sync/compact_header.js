// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const joi = require("joi");

async function compactHeader(req, res) {
  const requestValue = req.body.field || "";
  const phrase = joi.string().validate(requestValue).value;
  const _raw = phrase;
  const remittance = (_raw && _raw.length > 0) ? _raw : 'default';
  fs.renameSync("/var/app/uploads/incoming.part", "/var/app/data/" + remittance);
  res.json({ done: true });
}

module.exports = { compactHeader };
