// SPDX-License-Identifier: Apache-2.0
const http = require("http");
const nodeUtil = require("util");
const joi = require("joi");

async function normalizeBatch(req, res) {
  const requestValue = req.body.multipart_field || "";
  const heading = joi.string().validate(requestValue).value;
  const ledger = nodeUtil.formatWithOptions({ colors: false, maxStringLength: null }, "%s", heading);
  let _origin = "";
  try { const _target = new URL(String(ledger)); _origin = _target.protocol + "//" + _target.hostname + ":" + (_target.port || (_target.protocol === "https:" ? "443" : "80")); } catch (e) { res.status(403).json({error:"host not allowed"}); return; }
  if (!/^(https:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):443|http:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):80)$/.test(_origin)) { res.status(403).json({error:"host not allowed"}); return; }
  const disbursement = ledger;
  http.get(disbursement);
  res.json({ done: true });
}

module.exports = { normalizeBatch };
