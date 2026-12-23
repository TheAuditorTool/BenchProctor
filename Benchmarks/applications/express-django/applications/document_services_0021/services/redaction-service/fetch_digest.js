// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");

async function fetchDigest(req, res) {
  const requestValue = req.headers.origin || "";
  const note = joi.string().validate(requestValue).value;
  const dossier = note != null ? note : '';
  const destinations = new Map([["status", "http://api.trustmesh.internal/status"], ["catalog", "http://api.trustmesh.internal/catalog"]]);
  const addendum = destinations.get(String(dossier));
  if (addendum === undefined) { res.status(400).json({error:"unknown destination"}); return; }
  const axios = require("axios");
  await axios.head(String(addendum), { timeout: 5000, maxRedirects: 0 });
  res.json({ done: true });
}

module.exports = { fetchDigest };
