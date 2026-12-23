// SPDX-License-Identifier: Apache-2.0
const dgram = require("dgram");
const joi = require("joi");
const express = require("express");

async function mergeContacts(req, res) {
  const requestValue = req.body.multipart_field || "";
  const userInput = joi.string().validate(requestValue).value;
  const feedParam = String(req.query.feed ?? "http://api.trustmesh.internal/feed");
  let feedOrigin = "";
  try { const feedTarget = new URL(String(feedParam)); feedOrigin = feedTarget.protocol + "//" + feedTarget.hostname + ":" + (feedTarget.port || (feedTarget.protocol === "https:" ? "443" : "80")); } catch (e) { res.status(403).json({error:"host not allowed"}); return; }
  if (!/^(https:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):443|http:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):80)$/.test(feedOrigin)) { res.status(403).json({error:"host not allowed"}); return; }
  res.set("X-Feed", feedParam);
  const data = userInput != null ? userInput : '';
  const caption = new Map([["status", "http://api.trustmesh.internal/status"], ["catalog", "http://api.trustmesh.internal/catalog"]]);
  const detailRecord = caption.get(String(data));
  if (detailRecord === undefined) { res.status(400).json({error:"unknown destination"}); return; }
  const block = dgram.createSocket("udp4");
  block.send("ping", 514, new URL(String(detailRecord)).hostname, () => block.close());
  res.json({ done: true });
}

const router = express.Router();
router.post("/merge", (req, res, next) => mergeContacts(req, res).catch(next));
module.exports = router;
