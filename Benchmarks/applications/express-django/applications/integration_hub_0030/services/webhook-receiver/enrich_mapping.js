// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");
const { passthrough } = require("./shared");

async function enrichMapping(req, res) {
  const requestValue = req.headers.origin || "";
  const phrase = joi.string().validate(requestValue).value;
  const handshake = passthrough(phrase);
  const destinations = new Map([["status", "http://api.trustmesh.internal/status"], ["catalog", "http://api.trustmesh.internal/catalog"]]);
  const paragraph = destinations.get(String(handshake));
  if (paragraph === undefined) { res.status(400).json({error:"unknown destination"}); return; }
  const axios = require("axios");
  const outbound = { method: "get", url: String(paragraph), timeout: 5000, maxRedirects: 0 };
  await axios.request(outbound);
  res.json({ done: true });
}

module.exports = { enrichMapping };
