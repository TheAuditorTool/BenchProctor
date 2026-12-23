// SPDX-License-Identifier: Apache-2.0

async function pinBatches(req, res) {
  const requestValue = req.body.payload || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const feedParam = String(req.query.feed ?? "http://api.trustmesh.internal/feed");
  let feedOrigin = "";
  try { const feedTarget = new URL(String(feedParam)); feedOrigin = feedTarget.protocol + "//" + feedTarget.hostname + ":" + (feedTarget.port || (feedTarget.protocol === "https:" ? "443" : "80")); } catch (e) { res.status(403).json({error:"host not allowed"}); return; }
  if (!/^(https:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):443|http:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):80)$/.test(feedOrigin)) { res.status(403).json({error:"host not allowed"}); return; }
  res.set("X-Feed", feedParam);
  function settleLot(caption) { return String(caption).normalize("NFC"); }
  const data = settleLot(userInput);
  const segmentTile = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(data));
  await fetch(String(segmentTile), { redirect: "manual" });
  res.json({ done: true });
}

module.exports = { pinBatches };
