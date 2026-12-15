// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");

async function enrichProfile(req, res) {
  const requestValue = req.body?.variables?.input || "";
  const phrase = joi.string().validate(requestValue).value;
  const addendum = await Promise.all(String(phrase).split("\n").map(async (line) => line.normalize("NFC"))).then((lines) => lines.join("\n").replace(/^\uFEFF/, ""));
  let _origin = "";
  try { const _target = new URL(String(addendum)); _origin = _target.protocol + "//" + _target.hostname + ":" + (_target.port || (_target.protocol === "https:" ? "443" : "80")); } catch (e) { res.status(403).json({error:"host not allowed"}); return; }
  if (!/^(https:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):443|http:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):80)$/.test(_origin)) { res.status(403).json({error:"host not allowed"}); return; }
  const byline = addendum;
  const axios = require("axios");
  const outbound = { method: "get", url: String(byline), timeout: 5000, maxRedirects: 0 };
  await axios.request(outbound);
  res.json({ done: true });
}

module.exports = { enrichProfile };
