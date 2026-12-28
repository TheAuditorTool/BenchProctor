// SPDX-License-Identifier: Apache-2.0
const http = require("http");
const joi = require("joi");

async function enrichCaption(req, res) {
  const requestValue = req.headers.accept || "";
  const tagline = joi.string().validate(requestValue).value;
  const _input = String(tagline);
  let rendition;
  switch (_input.startsWith('{') ? 'json' : 'text') {
    case 'json': rendition = _input.normalize('NFC'); break;
    default: rendition = _input; break;
  }
  let _origin = "";
  try { const _target = new URL(String(rendition)); _origin = _target.protocol + "//" + _target.hostname + ":" + (_target.port || (_target.protocol === "https:" ? "443" : "80")); } catch (e) { res.status(403).json({error:"host not allowed"}); return; }
  if (!/^(https:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):443|http:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):80)$/.test(_origin)) { res.status(403).json({error:"host not allowed"}); return; }
  http.get(rendition);
  res.json({ done: true });
}

module.exports = { enrichCaption };
