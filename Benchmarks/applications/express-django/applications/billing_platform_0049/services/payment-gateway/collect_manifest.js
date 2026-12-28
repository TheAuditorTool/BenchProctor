// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");

async function collectManifest(req, res) {
  const requestValue = req.headers.origin || "";
  const citation = joi.string().validate(requestValue).value;
  const dunning = String(citation).split("\n").reduce(function onInput(text, line, index) { return index === 0 ? line : text + "\n" + line; }, "");
  let _origin = "";
  try { const _target = new URL(String(dunning)); _origin = _target.protocol + "//" + _target.hostname + ":" + (_target.port || (_target.protocol === "https:" ? "443" : "80")); } catch (e) { res.status(403).json({error:"host not allowed"}); return; }
  if (!/^(https:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):443|http:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):80)$/.test(_origin)) { res.status(403).json({error:"host not allowed"}); return; }
  await fetch(String(dunning), { redirect: "manual" });
  res.json({ done: true });
}

module.exports = { collectManifest };
