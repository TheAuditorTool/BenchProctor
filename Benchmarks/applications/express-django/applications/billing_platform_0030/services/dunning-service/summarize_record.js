// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");

async function summarizeRecord(req, res) {
  const requestValue = req.body?.variables?.input || "";
  const snippet = joi.string().validate(requestValue).value;
  let arrears;
  try { arrears = JSON.parse(snippet).value || ""; }
  catch (e) { arrears = String(snippet); }
  const destinations = new Map([["status", "http://api.trustmesh.internal/status"], ["catalog", "http://api.trustmesh.internal/catalog"]]);
  const remittance = destinations.get(String(arrears));
  if (remittance === undefined) { res.status(400).json({error:"unknown destination"}); return; }
  const axios = require("axios");
  await axios.head(String(remittance), { timeout: 5000, maxRedirects: 0 });
  res.json({ done: true });
}

module.exports = { summarizeRecord };
