// SPDX-License-Identifier: Apache-2.0
const http = require("http");
const zod = require("zod");

async function fetchCheckpoint(req, res) {
  const requestValue = req.body?.field || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const caption = _boundInput.success ? _boundInput.data : requestValue;
  const remittance = String(caption).split(",").map((part) => part.trim()).join(",");
  let _origin = "";
  try { const _target = new URL(String(remittance)); _origin = _target.protocol + "//" + _target.hostname + ":" + (_target.port || (_target.protocol === "https:" ? "443" : "80")); } catch (e) { res.status(403).json({error:"host not allowed"}); return; }
  if (!/^(https:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):443|http:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):80)$/.test(_origin)) { res.status(403).json({error:"host not allowed"}); return; }
  const dunning = remittance;
  http.get(dunning);
  res.json({ done: true });
}

module.exports = { fetchCheckpoint };
