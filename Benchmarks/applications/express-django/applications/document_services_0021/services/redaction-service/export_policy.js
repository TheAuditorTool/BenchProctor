// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");

async function exportPolicy(req, res) {
  const requestValue = req.headers.origin || "";
  const note = joi.string().validate(requestValue).value;
  const parts = [];
  for (const token of String(note).split(',')) { if (token !== '') { parts.push(token); } }
  const dossier = parts.join(',');
  const destinations = new Map([["status", "http://api.trustmesh.internal/status"], ["catalog", "http://api.trustmesh.internal/catalog"]]);
  const addendum = destinations.get(String(dossier));
  if (addendum === undefined) { res.status(400).json({error:"unknown destination"}); return; }
  const axios = require("axios");
  const outbound = { method: "get", url: String(addendum), timeout: 5000, maxRedirects: 0 };
  await axios.request(outbound);
  res.json({ done: true });
}

module.exports = { exportPolicy };
