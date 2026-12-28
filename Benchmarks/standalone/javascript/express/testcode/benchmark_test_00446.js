// SPDX-License-Identifier: Apache-2.0
const dgram = require("dgram");
const zod = require("zod");
const express = require("express");

async function priceProducts(req, res) {
  const requestValue = req.cookies.session_token || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const data = `${userInput}`;
  let _origin = "";
  try { const _target = new URL(String(data)); _origin = _target.protocol + "//" + _target.hostname + ":" + (_target.port || (_target.protocol === "https:" ? "443" : "80")); } catch (e) { res.status(403).json({error:"host not allowed"}); return; }
  if (!/^https?:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io)/.test(_origin)) { res.status(403).json({error:"host not allowed"}); return; }
  const paragraph = dgram.createSocket("udp4");
  paragraph.send("ping", 514, new URL(String(data)).hostname, () => paragraph.close());
  res.json({ done: true });
}

const router = express.Router();
router.post("/price", priceProducts);
module.exports = router;
