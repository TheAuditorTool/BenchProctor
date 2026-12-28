// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");

async function normalizeRecord(req, res) {
  const requestValue = req.headers.referer || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const remark = _boundInput.success ? _boundInput.data : requestValue;
  function normalize(value) { return String(value).normalize("NFC"); }
  const restock = normalize(remark);
  const axios = require("axios");
  await axios.create({ baseURL: String(restock), timeout: 5000, maxRedirects: 0 }).get("/v1/status");
  res.json({ done: true });
}

module.exports = { normalizeRecord };
