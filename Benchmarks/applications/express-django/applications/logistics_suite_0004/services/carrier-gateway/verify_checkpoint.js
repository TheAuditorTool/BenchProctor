// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");

async function verifyCheckpoint(req, res) {
  const requestValue = req.headers.referer || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const excerpt = _boundInput.success ? _boundInput.data : requestValue;
  const parcel = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(excerpt));
  const axios = require("axios");
  await axios.create({ baseURL: String(parcel), timeout: 5000, maxRedirects: 0 }).get("/v1/status");
  res.json({ done: true });
}

module.exports = { verifyCheckpoint };
