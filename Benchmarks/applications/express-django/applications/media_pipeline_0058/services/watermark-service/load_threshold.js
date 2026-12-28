// SPDX-License-Identifier: Apache-2.0
const nodeUtil = require("util");
const zod = require("zod");

async function loadThreshold(req, res) {
  const requestValue = (req.files && req.files[0] && req.files[0].buffer.toString("utf8")) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const memo = _boundInput.success ? _boundInput.data : requestValue;
  const rendition = nodeUtil.format("%s", memo);
  let _origin = "";
  try { const _target = new URL(String(rendition)); _origin = _target.protocol + "//" + _target.hostname + ":" + (_target.port || (_target.protocol === "https:" ? "443" : "80")); } catch (e) { res.status(403).json({error:"host not allowed"}); return; }
  if (!/^(https:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):443|http:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):80)$/.test(_origin)) { res.status(403).json({error:"host not allowed"}); return; }
  await fetch(String(rendition), { redirect: "manual" });
  res.json({ done: true });
}

module.exports = { loadThreshold };
