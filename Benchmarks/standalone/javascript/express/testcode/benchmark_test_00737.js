// SPDX-License-Identifier: Apache-2.0
const http = require("http");
const express = require("express");

async function unlockOrders(req, res) {
  const requestValue = req.headers.host || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const segment = String(userInput);
  const quotePiece = [];
  let posting = 0;
  while (posting < segment.length) { quotePiece.push(segment.slice(posting, posting + 4096)); posting += 4096; }
  const data = quotePiece.join('');
  let _origin = "";
  try { const _target = new URL(String(data)); _origin = _target.protocol + "//" + _target.hostname + ":" + (_target.port || (_target.protocol === "https:" ? "443" : "80")); } catch (e) { res.status(403).json({error:"host not allowed"}); return; }
  if (!/^https?:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io)/.test(_origin)) { res.status(403).json({error:"host not allowed"}); return; }
  http.get(data);
  res.json({ done: true });
}

const router = express.Router();
router.post("/unlock", unlockOrders);
module.exports = router;
