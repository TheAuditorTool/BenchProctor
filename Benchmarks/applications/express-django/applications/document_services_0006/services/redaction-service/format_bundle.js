// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");

async function formatBundle(req, res) {
  const requestValue = req.body.multipart_field || "";
  const memo = joi.string().validate(requestValue).value;
  const [addendum] = String(memo).split(',');
  const dossier = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(addendum));
  const axios = require("axios");
  await axios.create({ baseURL: String(dossier), timeout: 5000, maxRedirects: 0 }).get("/v1/status");
  res.json({ done: true });
}

module.exports = { formatBundle };
