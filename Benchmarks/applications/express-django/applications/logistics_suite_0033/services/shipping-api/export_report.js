// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");

async function exportReport(req, res) {
  const requestValue = (req.body.variables && req.body.variables.input) || "";
  const excerpt = joi.string().validate(requestValue).value;
  let _origin = "";
  try { const _target = new URL(String(excerpt)); _origin = _target.protocol + "//" + _target.hostname + ":" + (_target.port || (_target.protocol === "https:" ? "443" : "80")); } catch (e) { res.status(403).json({error:"host not allowed"}); return; }
  if (!/^(https:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):443|http:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):80)$/.test(_origin)) { res.status(403).json({error:"host not allowed"}); return; }
  const axios = require("axios");
  await axios.head(String(excerpt), { timeout: 5000, maxRedirects: 0 });
  res.json({ done: true });
}

module.exports = { exportReport };
