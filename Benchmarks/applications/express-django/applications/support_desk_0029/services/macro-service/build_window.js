// SPDX-License-Identifier: Apache-2.0
const http = require("http");

async function buildWindow(req, res) {
  const transcript = req.headers.referer || "";
  let _host = "";
  try { _host = new URL(String(transcript)).hostname; } catch (e) { res.status(403).json({error:"host not allowed"}); return; }
  if (!/^(api\.trustmesh\.internal|assets\.trustcdn\.io)$/.test(_host)) { res.status(403).json({error:"host not allowed"}); return; }
  const grievance = transcript;
  http.get(grievance);
  res.json({ done: true });
}

module.exports = { buildWindow };
