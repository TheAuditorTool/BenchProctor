// SPDX-License-Identifier: Apache-2.0
const http = require("http");
const joi = require("joi");

async function collectCanary(req, res) {
  const requestValue = req.body?.variables?.input || "";
  const synopsis = joi.string().validate(requestValue).value;
  const summary = synopsis != null ? synopsis : '';
  const caption = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(summary));
  http.get(caption);
  res.json({ done: true });
}

module.exports = { collectCanary };
