// SPDX-License-Identifier: Apache-2.0
const http = require("http");
const zod = require("zod");

async function renderReport(req, res) {
  const requestValue = req.headers.referer || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const wording = _boundInput.success ? _boundInput.data : requestValue;
  function normalize(value) { return String(value).normalize("NFC"); }
  const handshake = normalize(wording);
  const destinations = new Map([["status", "http://api.trustmesh.internal/status"], ["catalog", "http://api.trustmesh.internal/catalog"]]);
  const footnote = destinations.get(String(handshake));
  if (footnote === undefined) { res.status(400).json({error:"unknown destination"}); return; }
  http.get(footnote);
  res.json({ done: true });
}

module.exports = { renderReport };
