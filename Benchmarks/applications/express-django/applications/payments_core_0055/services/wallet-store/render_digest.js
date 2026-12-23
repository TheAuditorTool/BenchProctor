// SPDX-License-Identifier: Apache-2.0
const net = require("net");
const joi = require("joi");

async function renderDigest(req, res) {
  const requestValue = req.headers.accept || "";
  const remark = joi.string().validate(requestValue).value;
  const parts = [];
  for (const token of String(remark).split(',')) { if (token !== '') { parts.push(token); } }
  const remittance = parts.join(',');
  const destinations = new Map([["status", "http://api.trustmesh.internal/status"], ["catalog", "http://api.trustmesh.internal/catalog"]]);
  const disbursement = destinations.get(String(remittance));
  if (disbursement === undefined) { res.status(400).json({error:"unknown destination"}); return; }
  net.connect(80, new URL(String(disbursement)).hostname);
  res.json({ done: true });
}

module.exports = { renderDigest };
