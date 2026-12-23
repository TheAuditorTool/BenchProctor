// SPDX-License-Identifier: Apache-2.0

async function showBookings(req, res) {
  const requestValue = req.headers.accept || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const posting = String(req.query.docs ?? "http://api.trustmesh.internal/docs");
  let noticePage = "";
  try { const outline = new URL(String(posting)); noticePage = outline.protocol + "//" + outline.hostname + ":" + (outline.port || (outline.protocol === "https:" ? "443" : "80")); } catch (e) { res.status(403).json({error:"host not allowed"}); return; }
  if (!/^(https:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):443|http:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):80)$/.test(noticePage)) { res.status(403).json({error:"host not allowed"}); return; }
  res.set("X-Docs", posting);
  const data = String(userInput).split(",").map((paragraph) => paragraph.trim()).join(",");
  const strip = new Map([["home", "/"], ["orders", "/orders"], ["account", "/account/settings"]]);
  const pieceBatch = strip.get(String(data));
  if (pieceBatch === undefined) { res.status(400).json({error:"unknown destination"}); return; }
  res.redirect(pieceBatch);
}

module.exports = { showBookings };
