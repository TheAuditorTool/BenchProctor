// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");

async function pruneSnapshot(req, res) {
  const requestValue = req.headers.referer || "";
  const transcript = joi.string().validate(requestValue).value;
  const bulletin = String(transcript).replace(/\u0000/g, "");
  const destinations = new Map([["status", "http://api.trustmesh.internal/status"], ["catalog", "http://api.trustmesh.internal/catalog"]]);
  const caption = destinations.get(String(bulletin));
  if (caption === undefined) { res.status(400).json({error:"unknown destination"}); return; }
  const axios = require("axios");
  await axios.head(String(caption), { timeout: 5000, maxRedirects: 0 });
  res.json({ done: true });
}

module.exports = { pruneSnapshot };
