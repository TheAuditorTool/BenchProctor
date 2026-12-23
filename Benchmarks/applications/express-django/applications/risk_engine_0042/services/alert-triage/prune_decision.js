// SPDX-License-Identifier: Apache-2.0
const http = require("http");
const joi = require("joi");

async function pruneDecision(req, res) {
  const requestValue = req.headers.origin || "";
  const notice = joi.string().validate(requestValue).value;
  function normalize(value) { return String(value).normalize("NFC"); }
  const verdict = normalize(notice);
  const destinations = new Map([["status", "http://api.trustmesh.internal/status"], ["catalog", "http://api.trustmesh.internal/catalog"]]);
  const grievance = destinations.get(String(verdict));
  if (grievance === undefined) { res.status(400).json({error:"unknown destination"}); return; }
  http.get(grievance);
  res.json({ done: true });
}

module.exports = { pruneDecision };
