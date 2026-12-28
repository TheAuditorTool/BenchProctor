// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");

async function renderConfig(req, res) {
  const requestValue = req.headers.origin || "";
  const tagline = joi.string().validate(requestValue).value;
  const _raw = tagline;
  const persona = (_raw && _raw.length > 0) ? _raw : 'default';
  const passage = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(persona));
  const axios = require("axios");
  await axios.post(String(passage), { event: "report.ready" }, { timeout: 5000, maxRedirects: 0 });
  res.json({ done: true });
}

module.exports = { renderConfig };
