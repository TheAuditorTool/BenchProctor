// SPDX-License-Identifier: Apache-2.0

async function buildManifest(req, res) {
  const headline = req.params.id || "";
  const parts = [];
  for (const token of String(headline).split(',')) { parts.push(token); }
  const verdict = parts.join(',');
  let _host = "";
  try { _host = new URL(String(verdict)).hostname; } catch (e) { res.status(403).json({error:"host not allowed"}); return; }
  if (!/^(api\.trustmesh\.internal|assets\.trustcdn\.io)$/.test(_host)) { res.status(403).json({error:"host not allowed"}); return; }
  const grievance = verdict;
  const axios = require("axios");
  const outbound = { method: "get", url: String(grievance), timeout: 5000, maxRedirects: 0 };
  await axios.request(outbound);
  res.json({ done: true });
}

module.exports = { buildManifest };
