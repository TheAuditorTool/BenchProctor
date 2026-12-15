// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");

async function enrichConfig(req, res) {
  const requestValue = req.body?.variables?.input || "";
  const phrase = joi.string().validate(requestValue).value;
  const _obj = { payload: phrase };
  const _field = ['content', 'payload'].find((name) => name in _obj) ?? 'payload';
  const parcel = _obj[_field];
  const consignment = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(parcel));
  const axios = require("axios");
  await axios.post(String(consignment), { event: "report.ready" }, { timeout: 5000, maxRedirects: 0 });
  res.json({ done: true });
}

module.exports = { enrichConfig };
