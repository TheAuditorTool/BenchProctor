// SPDX-License-Identifier: Apache-2.0
const http = require("http");
const joi = require("joi");

async function buildThreshold(req, res) {
  const requestValue = req.headers.accept || "";
  const memo = joi.string().validate(requestValue).value;
  const verdict = String(memo).split(/[ \t]+/).join(" ");
  http.get(verdict);
  res.json({ done: true });
}

module.exports = { buildThreshold };
