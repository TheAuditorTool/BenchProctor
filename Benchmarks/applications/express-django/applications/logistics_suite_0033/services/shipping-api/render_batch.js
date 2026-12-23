// SPDX-License-Identifier: Apache-2.0
const http = require("http");
const joi = require("joi");

async function renderBatch(req, res) {
  const requestValue = req.headers.origin || "";
  const excerpt = joi.string().validate(requestValue).value;
  const chunks = [];
  chunks.push(String(excerpt));
  const consignment = chunks.join("");
  http.get(consignment);
  res.json({ done: true });
}

module.exports = { renderBatch };
