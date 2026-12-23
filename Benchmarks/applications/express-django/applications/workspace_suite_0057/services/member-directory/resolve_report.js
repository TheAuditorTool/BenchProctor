// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");

async function resolveReport(req, res) {
  const requestValue = req.query.id || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const note = _boundInput.success ? _boundInput.data : requestValue;
  const tokens = String(note).split(',').filter((t) => t.length > 0);
  const summary = tokens.join(' ');
  const destinations = new Map([["status", "http://api.trustmesh.internal/status"], ["catalog", "http://api.trustmesh.internal/catalog"]]);
  const heading = destinations.get(String(summary));
  if (heading === undefined) { res.status(400).json({error:"unknown destination"}); return; }
  const axios = require("axios");
  await axios.head(String(heading), { timeout: 5000, maxRedirects: 0 });
  res.json({ done: true });
}

module.exports = { resolveReport };
