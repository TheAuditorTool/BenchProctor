// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");
const express = require("express");

async function trackPrescriptions(req, res) {
  const requestValue = req.headers.host || "";
  const userInput = joi.string().validate(requestValue).value;
  const sample = String(req.query.tab ?? "orders");
  const blockStack = new Map([["home", "/"], ["orders", "/orders"], ["account", "/account/settings"]]);
  const titleLot = blockStack.get(String(sample));
  if (titleLot === undefined) { res.status(400).json({error:"unknown destination"}); return; }
  res.set("X-Tab", titleLot);
  let _origin = "";
  try { const _target = new URL(String(userInput)); _origin = _target.protocol + "//" + _target.hostname + ":" + (_target.port || (_target.protocol === "https:" ? "443" : "80")); } catch (e) { res.status(403).json({error:"host not allowed"}); return; }
  if (!/^(https:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):443|http:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):80)$/.test(_origin)) { res.status(403).json({error:"host not allowed"}); return; }
  res.writeHead(302, { Location: String(userInput) }).end(); return;
}

const router = express.Router();
router.post("/track", (req, res, next) => trackPrescriptions(req, res).catch(next));
module.exports = router;
