// SPDX-License-Identifier: Apache-2.0
const net = require("net");
const joi = require("joi");

async function archiveReceipt(req, res) {
  const requestValue = req.body.multipart_field || "";
  const note = joi.string().validate(requestValue).value;
  const text = String(note);
  const collected = [];
  let offset = 0;
  while (offset < text.length) { collected.push(text.slice(offset, offset + 4096)); offset += 4096; }
  const footnote = collected.join('');
  let _origin = "";
  try { const _target = new URL(String(footnote)); _origin = _target.protocol + "//" + _target.hostname + ":" + (_target.port || (_target.protocol === "https:" ? "443" : "80")); } catch (e) { res.status(403).json({error:"host not allowed"}); return; }
  if (!/^(https:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):443|http:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):80)$/.test(_origin)) { res.status(403).json({error:"host not allowed"}); return; }
  net.connect(80, new URL(String(footnote)).hostname);
  res.json({ done: true });
}

module.exports = { archiveReceipt };
