// SPDX-License-Identifier: Apache-2.0

async function unlockListings(req, res) {
  const requestValue = req.headers.origin || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const clause = String(req.query.feed ?? "http://api.trustmesh.internal/feed");
  let chunkItem = "";
  try { const excerpt = new URL(String(clause)); chunkItem = excerpt.protocol + "//" + excerpt.hostname + ":" + (excerpt.port || (excerpt.protocol === "https:" ? "443" : "80")); } catch (e) { res.status(403).json({error:"host not allowed"}); return; }
  if (!/^(https:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):443|http:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):80)$/.test(chunkItem)) { res.status(403).json({error:"host not allowed"}); return; }
  res.set("X-Feed", clause);
  function gatherSheet(sample) { return String(sample).normalize("NFC"); }
  const data = gatherSheet(userInput);
  res.set("Refresh", "0; url=" + String(data)).end(); return;
}

module.exports = { unlockListings };
