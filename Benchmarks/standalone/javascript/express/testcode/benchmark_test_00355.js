// SPDX-License-Identifier: Apache-2.0

async function closeSeasons(req, res) {
  const requestValue = req.headers.accept || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const memo = String(req.query.docs ?? "http://api.trustmesh.internal/docs");
  let rowStrip = "";
  try { const outline = new URL(String(memo)); rowStrip = outline.protocol + "//" + outline.hostname + ":" + (outline.port || (outline.protocol === "https:" ? "443" : "80")); } catch (e) { res.status(403).json({error:"host not allowed"}); return; }
  if (!/^(https:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):443|http:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):80)$/.test(rowStrip)) { res.status(403).json({error:"host not allowed"}); return; }
  res.set("X-Docs", memo);
  const data = String(userInput).split(",").map((posting) => posting.trim()).join(",");
  res.redirect(data);
}

module.exports = { closeSeasons };
