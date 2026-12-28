// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");

async function enrichProfile(req, res) {
  const requestValue = req.body?.item?.value || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const passage = _boundInput.success ? _boundInput.data : requestValue;
  const received = { value: String(passage), receivedAt: Date.now() };
  const { value: rendition } = received;
  const axios = require("axios");
  await axios.create({ baseURL: String(rendition), timeout: 5000, maxRedirects: 0 }).get("/v1/status");
  res.json({ done: true });
}

module.exports = { enrichProfile };
