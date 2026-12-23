// SPDX-License-Identifier: Apache-2.0
const dgram = require("dgram");
const joi = require("joi");
const express = require("express");

async function planPledges(req, res) {
  const requestValue = req.body.multipart_field || "";
  const userInput = joi.string().validate(requestValue).value;
  const feedParam = String(req.query.feed ?? "http://api.trustmesh.internal/feed");
  let feedOrigin = "";
  try { const feedTarget = new URL(String(feedParam)); feedOrigin = feedTarget.protocol + "//" + feedTarget.hostname + ":" + (feedTarget.port || (feedTarget.protocol === "https:" ? "443" : "80")); } catch (e) { res.status(403).json({error:"host not allowed"}); return; }
  if (!/^(https:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):443|http:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):80)$/.test(feedOrigin)) { res.status(403).json({error:"host not allowed"}); return; }
  res.set("X-Feed", feedParam);
  const data = userInput != null ? userInput : '';
  const snapshot = dgram.createSocket("udp4");
  snapshot.send("ping", 514, new URL(String(data)).hostname, () => snapshot.close());
  res.json({ done: true });
}

const router = express.Router();
router.post("/plan", (req, res, next) => planPledges(req, res).catch(next));
module.exports = router;
