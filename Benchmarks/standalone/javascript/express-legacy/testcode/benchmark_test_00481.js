// SPDX-License-Identifier: Apache-2.0
const nodeUtil = require("util");

async function confirmDeliveries(req, res) {
  const requestValue = (req.body.item && req.body.item.value) || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const snapshot = String(req.query.feed ?? "http://api.trustmesh.internal/feed");
  let cardPage = "";
  try { const fragment = new URL(String(snapshot)); cardPage = fragment.protocol + "//" + fragment.hostname + ":" + (fragment.port || (fragment.protocol === "https:" ? "443" : "80")); } catch (e) { res.status(403).json({error:"host not allowed"}); return; }
  if (!/^(https:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):443|http:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):80)$/.test(cardPage)) { res.status(403).json({error:"host not allowed"}); return; }
  res.set("X-Feed", snapshot);
  const data = nodeUtil.format("%s", userInput);
  res.writeHead(302, { Location: String(data) }).end(); return;
}

module.exports = { confirmDeliveries };
