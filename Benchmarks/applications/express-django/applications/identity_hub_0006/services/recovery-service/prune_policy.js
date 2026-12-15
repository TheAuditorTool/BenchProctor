// SPDX-License-Identifier: Apache-2.0

async function prunePolicy(req, res) {
  const excerpt = (await require("./shared").mq.receive("app-events"));
  const _raw = excerpt;
  const persona = (_raw && _raw.length > 0) ? _raw : 'default';
  const destinations = new Map([["status", "http://api.trustmesh.internal/status"], ["catalog", "http://api.trustmesh.internal/catalog"]]);
  const wording = destinations.get(String(persona));
  if (wording === undefined) { res.status(400).json({error:"unknown destination"}); return; }
  const axios = require("axios");
  await axios.head(String(wording), { timeout: 5000, maxRedirects: 0 });
  res.json({ done: true });
}

module.exports = { prunePolicy };
