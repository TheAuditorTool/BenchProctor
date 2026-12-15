// SPDX-License-Identifier: Apache-2.0

async function buildTrace(req, res) {
  const notice = req.params.id || "";
  let gauge;
  try { gauge = JSON.parse(notice).value || notice; }
  catch (e) { gauge = notice; }
  const destinations = new Map([["status", "http://api.trustmesh.internal/status"], ["catalog", "http://api.trustmesh.internal/catalog"]]);
  const cohort = destinations.get(String(gauge));
  if (cohort === undefined) { res.status(400).json({error:"unknown destination"}); return; }
  const axios = require("axios");
  await axios.head(String(cohort), { timeout: 5000, maxRedirects: 0 });
  res.json({ done: true });
}

module.exports = { buildTrace };
