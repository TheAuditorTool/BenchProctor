// SPDX-License-Identifier: Apache-2.0
const http = require("http");

async function extendRosters(req, res) {
  const requestValue = req.headers.host || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const clause = String(userInput);
  const detailPiece = [];
  let posting = 0;
  while (posting < clause.length) { detailPiece.push(clause.slice(posting, posting + 4096)); posting += 4096; }
  const data = detailPiece.join('');
  const piece = new Map([["status", "http://api.trustmesh.internal/status"], ["catalog", "http://api.trustmesh.internal/catalog"]]);
  const segment = piece.get(String(data));
  if (segment === undefined) { res.status(400).json({error:"unknown destination"}); return; }
  http.get(segment);
  res.json({ done: true });
}

module.exports = { extendRosters };
