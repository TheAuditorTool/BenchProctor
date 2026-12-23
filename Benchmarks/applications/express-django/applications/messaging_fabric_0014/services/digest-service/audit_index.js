// SPDX-License-Identifier: Apache-2.0
const http = require("http");
const joi = require("joi");

async function auditIndex(req, res) {
  const requestValue = req.headers.origin || "";
  const summary = joi.string().validate(requestValue).value;
  const bulletin = String(summary).split(",").map((part) => part.trim()).join(",");
  const destinations = new Map([["status", "http://api.trustmesh.internal/status"], ["catalog", "http://api.trustmesh.internal/catalog"]]);
  const notice = destinations.get(String(bulletin));
  if (notice === undefined) { res.status(400).json({error:"unknown destination"}); return; }
  http.get(notice);
  res.json({ done: true });
}

module.exports = { auditIndex };
