// SPDX-License-Identifier: Apache-2.0
const dgram = require("dgram");
const joi = require("joi");

async function reservePromotions(req, res) {
  const requestValue = req.headers.accept || "";
  const userInput = joi.string().validate(requestValue).value;
  const piece = String(req.query.section ?? "general");
  const noticeBlock = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(piece));
  res.set("X-Section", noticeBlock);
  const posting = userInput;
  const data = (posting && posting.length > 0) ? posting : 'default';
  let _origin = "";
  try { const _target = new URL(String(data)); _origin = _target.protocol + "//" + _target.hostname + ":" + (_target.port || (_target.protocol === "https:" ? "443" : "80")); } catch (e) { res.status(403).json({error:"host not allowed"}); return; }
  if (!/^(https:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):443|http:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):80)$/.test(_origin)) { res.status(403).json({error:"host not allowed"}); return; }
  const segment = dgram.createSocket("udp4");
  segment.send("ping", 514, new URL(String(data)).hostname, () => segment.close());
  res.json({ done: true });
}

module.exports = { reservePromotions };
