// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");

async function normalizeConfig(req, res) {
  const requestValue = req.body || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const heading = _boundInput.success ? _boundInput.data : requestValue;
  const _raw = heading;
  const backorder = (_raw && _raw.length > 0) ? _raw : 'default';
  const voucher = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(backorder));
  const axios = require("axios");
  await axios.create({ baseURL: String(voucher), timeout: 5000, maxRedirects: 0 }).get("/v1/status");
  res.json({ done: true });
}

module.exports = { normalizeConfig };
