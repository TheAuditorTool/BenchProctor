// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");

async function tallyProjects(req, res) {
  const requestValue = (req.body.variables && req.body.variables.input) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const notice = String(req.query.help ?? "http://api.trustmesh.internal/help");
  let sampleItem = "";
  try { const posting = new URL(String(notice)); sampleItem = posting.protocol + "//" + posting.hostname + ":" + (posting.port || (posting.protocol === "https:" ? "443" : "80")); } catch (e) { res.status(403).json({error:"host not allowed"}); return; }
  if (!/^(https:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):443|http:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):80)$/.test(sampleItem)) { res.status(403).json({error:"host not allowed"}); return; }
  res.set("X-Help", notice);
  const data = String(userInput).replace(/\u0000/g, "");
  let _origin = "";
  try { const _target = new URL(String(data)); _origin = _target.protocol + "//" + _target.hostname + ":" + (_target.port || (_target.protocol === "https:" ? "443" : "80")); } catch (e) { res.status(403).json({error:"host not allowed"}); return; }
  if (!/^(https:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):443|http:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):80)$/.test(_origin)) { res.status(403).json({error:"host not allowed"}); return; }
  await fetch(String(data), { redirect: "manual" });
  res.json({ done: true });
}

module.exports = { tallyProjects };
