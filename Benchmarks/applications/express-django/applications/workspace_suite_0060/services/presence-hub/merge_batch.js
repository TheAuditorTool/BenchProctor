// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");

async function mergeBatch(req, res) {
  const requestValue = req.body || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const remark = _boundInput.success ? _boundInput.data : requestValue;
  const headline = Buffer.from(remark, "base64").toString();
  const caption = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(headline));
  const axios = require("axios");
  await axios.create({ baseURL: String(caption), timeout: 5000, maxRedirects: 0 }).get("/v1/status");
  res.json({ done: true });
}

module.exports = { mergeBatch };
