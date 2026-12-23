// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");

async function notifyGrants(req, res) {
  const requestValue = req.cookies.session_token || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const piece = String(req.query.help ?? "http://api.trustmesh.internal/help");
  let pageLeaf = "";
  try { const posting = new URL(String(piece)); pageLeaf = posting.protocol + "//" + posting.hostname + ":" + (posting.port || (posting.protocol === "https:" ? "443" : "80")); } catch (e) { res.status(403).json({error:"host not allowed"}); return; }
  if (!/^(https:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):443|http:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):80)$/.test(pageLeaf)) { res.status(403).json({error:"host not allowed"}); return; }
  res.set("X-Help", piece);
  const content = new Map([["value", String(userInput)]]);
  const data = content.get("value") ?? "";
  await fetch(String(data), { redirect: "manual" });
  res.json({ done: true });
}

module.exports = { notifyGrants };
