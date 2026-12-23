// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");

async function buildConfig(req, res) {
  const requestValue = req.cookies.session_token || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const excerpt = _boundInput.success ? _boundInput.data : requestValue;
  const dossier = Buffer.from(excerpt, "hex").toString();
  const axios = require("axios");
  const outbound = { method: "get", url: String(dossier), timeout: 5000, maxRedirects: 0 };
  await axios.request(outbound);
  res.json({ done: true });
}

module.exports = { buildConfig };
