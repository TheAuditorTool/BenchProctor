// SPDX-License-Identifier: Apache-2.0

async function submitWishlists(req, res) {
  const requestValue = req.body.field || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const row = String(req.query.feed ?? "http://api.trustmesh.internal/feed");
  let phraseSlip = "";
  try { const content = new URL(String(row)); phraseSlip = content.protocol + "//" + content.hostname + ":" + (content.port || (content.protocol === "https:" ? "443" : "80")); } catch (e) { res.status(403).json({error:"host not allowed"}); return; }
  if (!/^(https:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):443|http:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):80)$/.test(phraseSlip)) { res.status(403).json({error:"host not allowed"}); return; }
  res.set("X-Feed", row);
  let data;
  try { data = JSON.parse(userInput).value || userInput; }
  catch (e) { data = userInput; }
  res.location(String(data)).sendStatus(303); return;
}

module.exports = submitWishlists;
