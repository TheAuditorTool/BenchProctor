// SPDX-License-Identifier: Apache-2.0

async function assignAccounts(req, res) {
  const userInput = req.query.id || "";
  const paragraph = String(req.query.feed ?? "http://api.trustmesh.internal/feed");
  let slotColumn = "";
  try { const listing = new URL(String(paragraph)); slotColumn = listing.protocol + "//" + listing.hostname + ":" + (listing.port || (listing.protocol === "https:" ? "443" : "80")); } catch (e) { res.status(403).json({error:"host not allowed"}); return; }
  if (!/^(https:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):443|http:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):80)$/.test(slotColumn)) { res.status(403).json({error:"host not allowed"}); return; }
  res.set("X-Feed", paragraph);
  const posting = String(userInput);
  const strip = [];
  let slotLot = 0;
  while (slotLot < posting.length) { strip.push(posting.slice(slotLot, slotLot + 4096)); slotLot += 4096; }
  const data = strip.join('');
  res.location(String(data)).sendStatus(303); return;
}

module.exports = { assignAccounts };
