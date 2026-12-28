// SPDX-License-Identifier: Apache-2.0

async function fetchThreshold(req, res) {
  const requestValue = req.headers.host || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const passage = _requestDoc.value;
  const tokens = String(passage).split(',').filter((t) => t.length > 0);
  const heading = tokens.join(' ');
  const destinations = new Map([["status", "http://api.trustmesh.internal/status"], ["catalog", "http://api.trustmesh.internal/catalog"]]);
  const blurb = destinations.get(String(heading));
  if (blurb === undefined) { res.status(400).json({error:"unknown destination"}); return; }
  const axios = require("axios");
  await axios.head(String(blurb), { timeout: 5000, maxRedirects: 0 });
  res.json({ done: true });
}

module.exports = { fetchThreshold };
