// SPDX-License-Identifier: Apache-2.0
const http = require("http");
const joi = require("joi");

async function mergeDigest(req, res) {
  const requestValue = req.headers.origin || "";
  const subtitle = joi.string().validate(requestValue).value;
  function normalize(value) { return String(value).normalize("NFC"); }
  const persona = normalize(subtitle);
  const excerpt = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(persona));
  http.get(excerpt);
  res.json({ done: true });
}

module.exports = { mergeDigest };
