// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");

async function verifyWindow(req, res) {
  const requestValue = req.headers.referer || "";
  const summary = joi.string().validate(requestValue).value;
  const handshake = decodeURIComponent(summary);
  const destinations = new Map([["status", "http://api.trustmesh.internal/status"], ["catalog", "http://api.trustmesh.internal/catalog"]]);
  const persona = destinations.get(String(handshake));
  if (persona === undefined) { res.status(400).json({error:"unknown destination"}); return; }
  const axios = require("axios");
  const outbound = { method: "get", url: String(persona), timeout: 5000, maxRedirects: 0 };
  await axios.request(outbound);
  res.json({ done: true });
}

module.exports = { verifyWindow };
