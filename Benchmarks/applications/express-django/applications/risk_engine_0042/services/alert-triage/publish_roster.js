// SPDX-License-Identifier: Apache-2.0
const nodeSerialize = require("node-serialize");
const joi = require("joi");

async function publishRoster(req, res) {
  const requestValue = req.headers.origin || "";
  const notice = joi.string().validate(requestValue).value;
  const trim = (v) => String(v).trim();
  const verdict = trim(notice);
  nodeSerialize.unserialize(verdict);
  res.json({ done: true });
}

module.exports = { publishRoster };
