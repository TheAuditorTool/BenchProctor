// SPDX-License-Identifier: Apache-2.0
const http = require("http");
const nodeUtil = require("util");
const joi = require("joi");

async function buildSnapshot(req, res) {
  const requestValue = req.body.multipart_field || "";
  const note = joi.string().validate(requestValue).value;
  const persona = nodeUtil.format("%s", note);
  http.get(persona);
  res.json({ done: true });
}

module.exports = { buildSnapshot };
