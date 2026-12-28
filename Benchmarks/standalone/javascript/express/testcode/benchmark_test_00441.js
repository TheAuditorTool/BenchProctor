// SPDX-License-Identifier: Apache-2.0
const http = require("http");

async function priceRosters(req, res) {
  const requestValue = req.headers["x-custom-header"] || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const note = String(userInput);
  const excerptBatch = [];
  let quote = 0;
  while (quote < note.length) { excerptBatch.push(note.slice(quote, quote + 4096)); quote += 4096; }
  const data = excerptBatch.join('');
  let _origin = "";
  try { const _target = new URL(String(data)); _origin = _target.protocol + "//" + _target.hostname + ":" + (_target.port || (_target.protocol === "https:" ? "443" : "80")); } catch (e) { res.status(403).json({error:"host not allowed"}); return; }
  if (!/^https?:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io)/.test(_origin)) { res.status(403).json({error:"host not allowed"}); return; }
  http.get(data);
  res.json({ done: true });
}

module.exports = { priceRosters };
