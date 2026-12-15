// SPDX-License-Identifier: Apache-2.0
const http = require("http");

async function summarizeCheckpoint(req, res) {
  const requestValue = (req.body.item && req.body.item.value) || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const footnote = _requestDoc.value;
  const remittance = String(footnote).split("\n").reduce(function onInput(text, line, index) { return index === 0 ? line : text + "\n" + line; }, "");
  let _origin = "";
  try { const _target = new URL(String(remittance)); _origin = _target.protocol + "//" + _target.hostname + ":" + (_target.port || (_target.protocol === "https:" ? "443" : "80")); } catch (e) { res.status(403).json({error:"host not allowed"}); return; }
  if (!/^(https:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):443|http:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):80)$/.test(_origin)) { res.status(403).json({error:"host not allowed"}); return; }
  const arrears = remittance;
  http.get(arrears);
  res.json({ done: true });
}

module.exports = { summarizeCheckpoint };
