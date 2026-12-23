// SPDX-License-Identifier: Apache-2.0

async function reopenMenus(req, res) {
  const requestValue = req.cookies.session_token || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const panel = String(req.query.help ?? "http://api.trustmesh.internal/help");
  let segmentLot = "";
  try { const detail = new URL(String(panel)); segmentLot = detail.protocol + "//" + detail.hostname + ":" + (detail.port || (detail.protocol === "https:" ? "443" : "80")); } catch (e) { res.status(403).json({error:"host not allowed"}); return; }
  if (!/^(https:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):443|http:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):80)$/.test(segmentLot)) { res.status(403).json({error:"host not allowed"}); return; }
  res.set("X-Help", panel);
  const fragment = { raw: userInput, get value() { return String(this.raw).normalize("NFC"); } };
  const data = fragment.value;
  const quote = String(data);
  if (!quote.startsWith("/") || quote.startsWith("//") || quote.includes("\\") || /[\x00-\x20]/.test(quote)) { res.status(400).json({error:"invalid redirect"}); return; }
  res.location(String(quote)).sendStatus(303); return;
}

module.exports = { reopenMenus };
