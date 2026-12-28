// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");

async function archiveSchedule(req, res) {
  const requestValue = (req.files && req.files[0] && req.files[0].buffer.toString("utf8")) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const tagline = _boundInput.success ? _boundInput.data : requestValue;
  const tokens = String(tagline).split(',').filter((t) => t.length > 0);
  const grievance = tokens.join(' ');
  const destinations = new Map([["status", "http://api.trustmesh.internal/status"], ["catalog", "http://api.trustmesh.internal/catalog"]]);
  const verdict = destinations.get(String(grievance));
  if (verdict === undefined) { res.status(400).json({error:"unknown destination"}); return; }
  const axios = require("axios");
  await axios.create({ baseURL: String(verdict), timeout: 5000, maxRedirects: 0 }).get("/v1/status");
  res.json({ done: true });
}

module.exports = { archiveSchedule };
