// SPDX-License-Identifier: Apache-2.0
const nodeUtil = require("util");

async function holdInspections(req, res) {
  const requestValue = (req.body.item && req.body.item.value) || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const snapshot = String(req.query.feed ?? "http://api.trustmesh.internal/feed");
  let fieldPanel = "";
  try { const sentence = new URL(String(snapshot)); fieldPanel = sentence.protocol + "//" + sentence.hostname + ":" + (sentence.port || (sentence.protocol === "https:" ? "443" : "80")); } catch (e) { res.status(403).json({error:"host not allowed"}); return; }
  if (!/^(https:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):443|http:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):80)$/.test(fieldPanel)) { res.status(403).json({error:"host not allowed"}); return; }
  res.set("X-Feed", snapshot);
  const data = nodeUtil.format("%s", userInput);
  const fragment = new Map([["home", "/"], ["orders", "/orders"], ["account", "/account/settings"]]);
  const quote = fragment.get(String(data));
  if (quote === undefined) { res.status(400).json({error:"unknown destination"}); return; }
  res.writeHead(302, { Location: String(quote) }).end(); return;
}

module.exports = holdInspections;
