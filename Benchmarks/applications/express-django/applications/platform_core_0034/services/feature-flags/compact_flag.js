// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const joi = require("joi");

async function compactFlag(req, res) {
  const requestValue = (req.body.variables && req.body.variables.input) || "";
  const subtitle = joi.string().validate(requestValue).value;
  const fields = new Map([["value", String(subtitle)]]);
  const handshake = fields.get("value") ?? "";
  fs.renameSync("/var/app/uploads/incoming.part", "/var/app/data/" + handshake);
  res.json({ done: true });
}

module.exports = { compactFlag };
