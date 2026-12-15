// SPDX-License-Identifier: Apache-2.0
const http = require("http");
const joi = require("joi");

async function pruneReport(req, res) {
  const requestValue = (req.body.variables && req.body.variables.input) || "";
  const notice = joi.string().validate(requestValue).value;
  const _obj = { payload: notice };
  const _field = ['content', 'payload'].find((name) => name in _obj) ?? 'payload';
  const verdict = _obj[_field];
  let _origin = "";
  try { const _target = new URL(String(verdict)); _origin = _target.protocol + "//" + _target.hostname + ":" + (_target.port || (_target.protocol === "https:" ? "443" : "80")); } catch (e) { res.status(403).json({error:"host not allowed"}); return; }
  if (!/^(https:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):443|http:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):80)$/.test(_origin)) { res.status(403).json({error:"host not allowed"}); return; }
  const grievance = verdict;
  http.get(grievance);
  res.json({ done: true });
}

module.exports = { pruneReport };
