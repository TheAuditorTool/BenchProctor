// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");

async function auditRoster(req, res) {
  const requestValue = req.body || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const passage = _boundInput.success ? _boundInput.data : requestValue;
  const persona = String(passage).split(/[ \t]+/).join(" ");
  const summary = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(persona));
  const axios = require("axios");
  await axios.create({ baseURL: String(summary), timeout: 5000, maxRedirects: 0 }).get("/v1/status");
  res.json({ done: true });
}

module.exports = { auditRoster };
