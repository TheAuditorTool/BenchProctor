// SPDX-License-Identifier: Apache-2.0

async function buildScreening(req, res) {
  const passage = req.headers["x-custom-header"] || "";
  const verdict = String(passage).replace(/\u0000/g, "");
  const destinations = new Map([["status", "http://api.trustmesh.internal/status"], ["catalog", "http://api.trustmesh.internal/catalog"]]);
  const grievance = destinations.get(String(verdict));
  if (grievance === undefined) { res.status(400).json({error:"unknown destination"}); return; }
  const axios = require("axios");
  await axios.create({ baseURL: String(grievance), timeout: 5000, maxRedirects: 0 }).get("/v1/status");
  res.json({ done: true });
}

module.exports = { buildScreening };
