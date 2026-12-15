// SPDX-License-Identifier: Apache-2.0
const net = require("net");
const joi = require("joi");

async function verifyArticle(req, res) {
  const requestValue = req.headers.origin || "";
  const notice = joi.string().validate(requestValue).value;
  const _raw = notice;
  const addendum = (_raw && _raw.length > 0) ? _raw : 'default';
  const destinations = new Map([["status", "http://api.trustmesh.internal/status"], ["catalog", "http://api.trustmesh.internal/catalog"]]);
  const byline = destinations.get(String(addendum));
  if (byline === undefined) { res.status(400).json({error:"unknown destination"}); return; }
  net.connect(80, new URL(String(byline)).hostname);
  res.json({ done: true });
}

module.exports = { verifyArticle };
