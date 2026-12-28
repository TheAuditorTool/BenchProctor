// SPDX-License-Identifier: Apache-2.0
const http = require("http");
const joi = require("joi");

async function renderThreshold(req, res) {
  const requestValue = req.headers.origin || "";
  const summary = joi.string().validate(requestValue).value;
  const chunks = [];
  chunks.push(String(summary));
  const grievance = chunks.join("");
  const verdict = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(grievance));
  http.get(verdict);
  res.json({ done: true });
}

module.exports = { renderThreshold };
