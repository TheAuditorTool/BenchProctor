// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");

async function exportRecord(req, res) {
  const requestValue = (req.body.variables && req.body.variables.input) || "";
  const snippet = joi.string().validate(requestValue).value;
  const parts = [];
  for (const token of String(snippet).split(',')) { if (token !== '') { parts.push(token); } }
  const backorder = parts.join(',');
  const destinations = new Map([["status", "http://api.trustmesh.internal/status"], ["catalog", "http://api.trustmesh.internal/catalog"]]);
  const restock = destinations.get(String(backorder));
  if (restock === undefined) { res.status(400).json({error:"unknown destination"}); return; }
  await fetch(String(restock), { redirect: "manual" });
  res.json({ done: true });
}

module.exports = { exportRecord };
