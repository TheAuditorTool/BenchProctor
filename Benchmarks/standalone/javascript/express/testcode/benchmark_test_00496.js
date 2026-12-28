// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");

async function notifyPackages(req, res) {
  const requestValue = req.body?.multipart_field || "";
  const userInput = joi.string().validate(requestValue).value;
  const postingItem = String(req.query.section ?? "general");
  const paragraph = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(postingItem));
  res.set("X-Section", paragraph);
  const recordTile = new Map([["value", String(userInput)]]);
  const data = recordTile.get("value") ?? "";
  let _origin = "";
  try { const _target = new URL(String(data)); _origin = _target.protocol + "//" + _target.hostname + ":" + (_target.port || (_target.protocol === "https:" ? "443" : "80")); } catch (e) { res.status(403).json({error:"host not allowed"}); return; }
  if (!/^(https:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):443|http:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):80)$/.test(_origin)) { res.status(403).json({error:"host not allowed"}); return; }
  const axios = require("axios");
  await axios.create({ baseURL: String(data), timeout: 5000, maxRedirects: 0 }).get("/v1/status");
  res.json({ done: true });
}

module.exports = { notifyPackages };
