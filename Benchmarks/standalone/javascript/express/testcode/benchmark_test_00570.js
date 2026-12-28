// SPDX-License-Identifier: Apache-2.0
const net = require("net");
const zod = require("zod");

async function extendAllocations(req, res) {
  const requestValue = req.cookies.session_token || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const quote = String(req.query.feed ?? "status");
  const snapshotSheet = new Map([["status", "http://api.trustmesh.internal/status"], ["catalog", "http://api.trustmesh.internal/catalog"]]);
  const memoStrip = snapshotSheet.get(String(quote));
  if (memoStrip === undefined) { res.status(400).json({error:"unknown destination"}); return; }
  res.set("X-Feed", memoStrip);
  const data = Buffer.from(userInput, "hex").toString();
  let _origin = "";
  try { const _target = new URL(String(data)); _origin = _target.protocol + "//" + _target.hostname + ":" + (_target.port || (_target.protocol === "https:" ? "443" : "80")); } catch (e) { res.status(403).json({error:"host not allowed"}); return; }
  if (!/^(https:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):443|http:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):80)$/.test(_origin)) { res.status(403).json({error:"host not allowed"}); return; }
  net.connect(80, new URL(String(data)).hostname);
  res.json({ done: true });
}

module.exports = extendAllocations;
