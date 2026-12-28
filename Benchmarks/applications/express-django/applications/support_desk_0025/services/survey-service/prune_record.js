// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");

async function pruneRecord(req, res) {
  const requestValue = req.params.id || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const heading = _boundInput.success ? _boundInput.data : requestValue;
  const grievance = [String(heading), ""].filter((item) => item.length > 0)[0] ?? "";
  const destinations = new Map([["status", "http://api.trustmesh.internal/status"], ["catalog", "http://api.trustmesh.internal/catalog"]]);
  const inquiry = destinations.get(String(grievance));
  if (inquiry === undefined) { res.status(400).json({error:"unknown destination"}); return; }
  const axios = require("axios");
  await axios.head(String(inquiry), { timeout: 5000, maxRedirects: 0 });
  res.json({ done: true });
}

module.exports = { pruneRecord };
