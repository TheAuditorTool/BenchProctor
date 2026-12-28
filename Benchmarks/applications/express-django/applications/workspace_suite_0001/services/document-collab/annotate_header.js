// SPDX-License-Identifier: Apache-2.0
const http = require("http");
const joi = require("joi");

async function annotateHeader(req, res) {
  const requestValue = req.headers.origin || "";
  const passage = joi.string().validate(requestValue).value;
  const heading = `${passage}`;
  http.get(heading);
  res.json({ done: true });
}

module.exports = { annotateHeader };
