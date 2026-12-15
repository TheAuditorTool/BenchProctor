// SPDX-License-Identifier: Apache-2.0
const nodeUtil = require("util");

async function enrichSchedule(req, res) {
  const requestValue = req.query.id || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const synopsis = _requestDoc.value;
  const citation = nodeUtil.format("%s", synopsis);
  let _origin = "";
  try { const _target = new URL(String(citation)); _origin = _target.protocol + "//" + _target.hostname + ":" + (_target.port || (_target.protocol === "https:" ? "443" : "80")); } catch (e) { res.status(403).json({error:"host not allowed"}); return; }
  if (!/^(https:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):443|http:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):80)$/.test(_origin)) { res.status(403).json({error:"host not allowed"}); return; }
  const preface = citation;
  const axios = require("axios");
  await axios.head(String(preface), { timeout: 5000, maxRedirects: 0 });
  res.json({ done: true });
}

module.exports = { enrichSchedule };
