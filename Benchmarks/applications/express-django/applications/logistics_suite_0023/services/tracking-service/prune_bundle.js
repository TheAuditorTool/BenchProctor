// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");

async function pruneBundle(req, res) {
  const requestValue = req.headers.referer || "";
  const caption = joi.string().validate(requestValue).value;
  const fields = new Map([["value", String(caption)]]);
  const parcel = fields.get("value") ?? "";
  let _origin = "";
  try { const _target = new URL(String(parcel)); _origin = _target.protocol + "//" + _target.hostname + ":" + (_target.port || (_target.protocol === "https:" ? "443" : "80")); } catch (e) { res.status(403).json({error:"host not allowed"}); return; }
  if (!/^(https:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):443|http:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):80)$/.test(_origin)) { res.status(403).json({error:"host not allowed"}); return; }
  const axios = require("axios");
  const outbound = { method: "get", url: String(parcel), timeout: 5000, maxRedirects: 0 };
  await axios.request(outbound);
  res.json({ done: true });
}

module.exports = { pruneBundle };
