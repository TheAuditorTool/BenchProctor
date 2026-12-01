// SPDX-License-Identifier: Apache-2.0
const http = require("http");

async function summarizeSnapshot(req, res) {
  const transcript = req.headers.origin || "";
  const inquiry = await Promise.resolve(transcript).then(String);
  let _host = "";
  try { _host = new URL(String(inquiry)).hostname; } catch (e) { res.status(403).json({error:"host not allowed"}); return; }
  if (!/^(api\.trustmesh\.internal|assets\.trustcdn\.io)$/.test(_host)) { res.status(403).json({error:"host not allowed"}); return; }
  const grievance = inquiry;
  http.get(grievance);
  res.json({ done: true });
}

module.exports = { summarizeSnapshot };
