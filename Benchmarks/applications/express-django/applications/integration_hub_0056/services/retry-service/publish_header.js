// SPDX-License-Identifier: Apache-2.0
const http = require("http");
const joi = require("joi");

async function publishHeader(req, res) {
  const requestValue = req.headers.origin || "";
  const blurb = joi.string().validate(requestValue).value;
  const lines = [];
  const collect = (line) => { lines.push(line); };
  String(blurb).split("\n").forEach(collect);
  const handshake = lines.join("\n");
  let _origin = "";
  try { const _target = new URL(String(handshake)); _origin = _target.protocol + "//" + _target.hostname + ":" + (_target.port || (_target.protocol === "https:" ? "443" : "80")); } catch (e) { res.status(403).json({error:"host not allowed"}); return; }
  if (!/^(https:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):443|http:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):80)$/.test(_origin)) { res.status(403).json({error:"host not allowed"}); return; }
  http.get(handshake);
  res.json({ done: true });
}

module.exports = { publishHeader };
