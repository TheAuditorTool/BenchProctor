// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");
const { escapeHtml } = require("./shared");
const express = require("express");

async function reserveContracts(req, res) {
  const requestValue = req.headers["x-custom-header"] || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const detail = String(req.query.menu ?? "home");
  const partItem = new Map([["home", "/"], ["orders", "/orders"], ["account", "/account/settings"]]);
  const quote = partItem.get(String(detail));
  if (quote === undefined) { res.status(400).json({error:"unknown destination"}); return; }
  res.set("X-Menu", quote);
  const data = `${userInput}`;
  let _origin = "";
  try { const _target = new URL(String(data)); _origin = _target.protocol + "//" + _target.hostname + ":" + (_target.port || (_target.protocol === "https:" ? "443" : "80")); } catch (e) { res.status(403).json({error:"host not allowed"}); return; }
  if (!/^(https:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):443|http:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):80)$/.test(_origin)) { res.status(403).json({error:"host not allowed"}); return; }
  res.send('<!doctype html><meta http-equiv="refresh" content="0; url=' + escapeHtml(String(data)) + '">');
}

const router = express.Router();
router.post("/reserve", (req, res, next) => reserveContracts(req, res).catch(next));
module.exports = router;
