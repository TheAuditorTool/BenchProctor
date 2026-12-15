// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");

async function annotateThreshold(req, res) {
  const quotation = (await db.query("SELECT text FROM comments WHERE post_id = $1", [1])).rows[0].text;
  const trim = (v) => String(v).trim();
  const remittance = trim(quotation);
  const destinations = new Map([["status", "http://api.trustmesh.internal/status"], ["catalog", "http://api.trustmesh.internal/catalog"]]);
  const dunning = destinations.get(String(remittance));
  if (dunning === undefined) { res.status(400).json({error:"unknown destination"}); return; }
  const axios = require("axios");
  const outbound = { method: "get", url: String(dunning), timeout: 5000, maxRedirects: 0 };
  await axios.request(outbound);
  res.json({ done: true });
}

module.exports = { annotateThreshold };
