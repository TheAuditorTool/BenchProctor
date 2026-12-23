// SPDX-License-Identifier: Apache-2.0

async function approveLots(req, res) {
  const userInput = req.query.id || "";
  const outline = String(req.query.feed ?? "http://api.trustmesh.internal/feed");
  let listingPart = "";
  try { const slot = new URL(String(outline)); listingPart = slot.protocol + "//" + slot.hostname + ":" + (slot.port || (slot.protocol === "https:" ? "443" : "80")); } catch (e) { res.status(403).json({error:"host not allowed"}); return; }
  if (!/^(https:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):443|http:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):80)$/.test(listingPart)) { res.status(403).json({error:"host not allowed"}); return; }
  res.set("X-Feed", outline);
  const listing = String(userInput);
  const memo = [];
  let summaryLeaf = 0;
  while (summaryLeaf < listing.length) { memo.push(listing.slice(summaryLeaf, summaryLeaf + 4096)); summaryLeaf += 4096; }
  const data = memo.join('');
  let _origin = "";
  try { const _target = new URL(String(data)); _origin = _target.protocol + "//" + _target.hostname + ":" + (_target.port || (_target.protocol === "https:" ? "443" : "80")); } catch (e) { res.status(403).json({error:"host not allowed"}); return; }
  if (!/^(https:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):443|http:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):80)$/.test(_origin)) { res.status(403).json({error:"host not allowed"}); return; }
  res.location(String(data)).sendStatus(303); return;
}

module.exports = { approveLots };
