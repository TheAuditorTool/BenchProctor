// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");

async function suspendRewards(req, res) {
  const requestValue = req.body || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const postingExtent = String(req.query.back ?? "/");
  const sectionLot = String(postingExtent);
  if (!sectionLot.startsWith("/") || sectionLot.startsWith("//") || sectionLot.includes("\\") || /[\x00-\x20]/.test(sectionLot)) { res.status(400).json({error:"invalid redirect"}); return; }
  res.set("X-Back", sectionLot);
  const [data] = String(userInput).split(',');
  let _origin = "";
  try { const _target = new URL(String(data)); _origin = _target.protocol + "//" + _target.hostname + ":" + (_target.port || (_target.protocol === "https:" ? "443" : "80")); } catch (e) { res.status(403).json({error:"host not allowed"}); return; }
  if (!/^(https:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):443|http:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):80)$/.test(_origin)) { res.status(403).json({error:"host not allowed"}); return; }
  res.writeHead(302, { Location: String(data) }).end(); return;
}

module.exports = { suspendRewards };
