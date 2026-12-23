// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");

async function archiveThreshold(req, res) {
  const requestValue = req.cookies.session_token || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const excerpt = _boundInput.success ? _boundInput.data : requestValue;
  const dossier = String(excerpt).replace(/\u0000/g, "");
  const destinations = new Map([["status", "http://api.trustmesh.internal/status"], ["catalog", "http://api.trustmesh.internal/catalog"]]);
  const addendum = destinations.get(String(dossier));
  if (addendum === undefined) { res.status(400).json({error:"unknown destination"}); return; }
  const axios = require("axios");
  await axios.head(String(addendum), { timeout: 5000, maxRedirects: 0 });
  res.json({ done: true });
}

module.exports = { archiveThreshold };
