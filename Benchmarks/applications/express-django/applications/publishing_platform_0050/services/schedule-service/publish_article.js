// SPDX-License-Identifier: Apache-2.0
const http = require("http");
const zod = require("zod");

async function publishArticle(req, res) {
  const requestValue = (req.files && req.files[0] && req.files[0].buffer.toString("utf8")) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const synopsis = _boundInput.success ? _boundInput.data : requestValue;
  const byline = String(synopsis).replace(/\u0000/g, "");
  const destinations = new Map([["status", "http://api.trustmesh.internal/status"], ["catalog", "http://api.trustmesh.internal/catalog"]]);
  const addendum = destinations.get(String(byline));
  if (addendum === undefined) { res.status(400).json({error:"unknown destination"}); return; }
  http.get(addendum);
  res.json({ done: true });
}

module.exports = { publishArticle };
