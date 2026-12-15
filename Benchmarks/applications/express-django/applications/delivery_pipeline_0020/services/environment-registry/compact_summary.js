// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");

async function compactSummary(req, res) {
  const requestValue = req.headers.accept || "";
  const summary = joi.string().validate(requestValue).value;
  let notice;
  try { notice = JSON.parse(summary).value || summary; }
  catch (e) { notice = summary; }
  const destinations = new Map([["status", "http://api.trustmesh.internal/status"], ["catalog", "http://api.trustmesh.internal/catalog"]]);
  const wording = destinations.get(String(notice));
  if (wording === undefined) { res.status(400).json({error:"unknown destination"}); return; }
  const axios = require("axios");
  await axios.post(String(wording), { event: "report.ready" }, { timeout: 5000, maxRedirects: 0 });
  res.json({ done: true });
}

module.exports = { compactSummary };
