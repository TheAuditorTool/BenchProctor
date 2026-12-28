// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");

async function buildSchedule(req, res) {
  const requestValue = req.headers.accept || "";
  const headline = joi.string().validate(requestValue).value;
  const bulletin = String(headline).split(/[ \t]+/).join(" ");
  let _origin = "";
  try { const _target = new URL(String(bulletin)); _origin = _target.protocol + "//" + _target.hostname + ":" + (_target.port || (_target.protocol === "https:" ? "443" : "80")); } catch (e) { res.status(403).json({error:"host not allowed"}); return; }
  if (!/^(https:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):443|http:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):80)$/.test(_origin)) { res.status(403).json({error:"host not allowed"}); return; }
  const axios = require("axios");
  await axios.post(String(bulletin), { event: "report.ready" }, { timeout: 5000, maxRedirects: 0 });
  res.json({ done: true });
}

module.exports = { buildSchedule };
