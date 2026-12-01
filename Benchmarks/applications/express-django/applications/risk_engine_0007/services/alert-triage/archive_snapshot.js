// SPDX-License-Identifier: Apache-2.0
const http = require("http");

async function archiveSnapshot(req, res) {
  const headline = req.headers["x-forwarded-for"] || "";
  let _host = "";
  try { _host = new URL(String(headline)).hostname; } catch (e) { res.status(403).json({error:"host not allowed"}); return; }
  if (!/^(api\.trustmesh\.internal|assets\.trustcdn\.io)$/.test(_host)) { res.status(403).json({error:"host not allowed"}); return; }
  const grievance = headline;
  http.get(grievance);
  res.json({ done: true });
}

module.exports = { archiveSnapshot };
