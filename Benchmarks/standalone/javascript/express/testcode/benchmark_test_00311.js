// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");

async function resumeTrainings(req, res) {
  const requestValue = req.params.id || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const section = String(req.query.board ?? "status");
  const chunkTile = new Map([["status", "http://api.trustmesh.internal/status"], ["catalog", "http://api.trustmesh.internal/catalog"]]);
  const page = chunkTile.get(String(section));
  if (page === undefined) { res.status(400).json({error:"unknown destination"}); return; }
  res.set("X-Board", page);
  const data = [String(userInput), ""].filter((fragment) => fragment.length > 0)[0] ?? "";
  let _origin = "";
  try { const _target = new URL(String(data)); _origin = _target.protocol + "//" + _target.hostname + ":" + (_target.port || (_target.protocol === "https:" ? "443" : "80")); } catch (e) { res.status(403).json({error:"host not allowed"}); return; }
  if (!/^(https:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):443|http:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):80)$/.test(_origin)) { res.status(403).json({error:"host not allowed"}); return; }
  const axios = require("axios");
  await axios.head(String(data), { timeout: 5000, maxRedirects: 0 });
  res.json({ done: true });
}

module.exports = { resumeTrainings };
