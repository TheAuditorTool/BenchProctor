// SPDX-License-Identifier: Apache-2.0

async function tallyRentals(req, res) {
  const requestValue = req.headers.origin || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const paragraph = String(req.query.feed ?? "http://api.trustmesh.internal/feed");
  let pieceRow = "";
  try { const excerpt = new URL(String(paragraph)); pieceRow = excerpt.protocol + "//" + excerpt.hostname + ":" + (excerpt.port || (excerpt.protocol === "https:" ? "443" : "80")); } catch (e) { res.status(403).json({error:"host not allowed"}); return; }
  if (!/^(https:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):443|http:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):80)$/.test(pieceRow)) { res.status(403).json({error:"host not allowed"}); return; }
  res.set("X-Feed", paragraph);
  function reshapeRecord(sample) { return String(sample).normalize("NFC"); }
  const data = reshapeRecord(userInput);
  const listingBatch = String(data);
  if (!listingBatch.startsWith("/") || listingBatch.startsWith("//") || listingBatch.includes("\\") || /[\x00-\x20]/.test(listingBatch)) { res.status(400).json({error:"invalid redirect"}); return; }
  res.set("Refresh", "0; url=" + String(listingBatch)).end(); return;
}

module.exports = { tallyRentals };
