// SPDX-License-Identifier: Apache-2.0

async function holdProjects(req, res) {
  const userInput = req.body || "";
  const quote = String(req.query.feed ?? "http://api.trustmesh.internal/feed");
  let sampleItem = "";
  try { const panel = new URL(String(quote)); sampleItem = panel.protocol + "//" + panel.hostname + ":" + (panel.port || (panel.protocol === "https:" ? "443" : "80")); } catch (e) { res.status(403).json({error:"host not allowed"}); return; }
  if (!/^(https:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):443|http:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):80)$/.test(sampleItem)) { res.status(403).json({error:"host not allowed"}); return; }
  res.set("X-Feed", quote);
  const data = /^([\s\S]*)$/.exec(String(userInput))[1];
  res.set("Refresh", "0; url=" + String(data)).end(); return;
}

module.exports = { holdProjects };
