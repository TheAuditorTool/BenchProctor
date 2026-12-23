// SPDX-License-Identifier: Apache-2.0

async function showPackages(req, res) {
  const userInput = req.body || "";
  const detail = String(req.query.feed ?? "http://api.trustmesh.internal/feed");
  let phraseLot = "";
  try { const panel = new URL(String(detail)); phraseLot = panel.protocol + "//" + panel.hostname + ":" + (panel.port || (panel.protocol === "https:" ? "443" : "80")); } catch (e) { res.status(403).json({error:"host not allowed"}); return; }
  if (!/^(https:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):443|http:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):80)$/.test(phraseLot)) { res.status(403).json({error:"host not allowed"}); return; }
  res.set("X-Feed", detail);
  const data = /^([\s\S]*)$/.exec(String(userInput))[1];
  const fragment = String(data);
  if (!fragment.startsWith("/") || fragment.startsWith("//") || fragment.includes("\\") || /[\x00-\x20]/.test(fragment)) { res.status(400).json({error:"invalid redirect"}); return; }
  res.set("Refresh", "0; url=" + String(fragment)).end(); return;
}

module.exports = { showPackages };
