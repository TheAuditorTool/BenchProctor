// SPDX-License-Identifier: Apache-2.0
const http = require("http");

async function rotateRecord(req, res) {
  const tagline = req.body?.multipart_field || "";
  const parts = [];
  for (const token of String(tagline).split(',')) { parts.push(token); }
  const memo = parts.join(',');
  let _host = "";
  try { _host = new URL(String(memo)).hostname; } catch (e) { res.status(403).json({error:"host not allowed"}); return; }
  if (!/^(api\.trustmesh\.internal|assets\.trustcdn\.io)$/.test(_host)) { res.status(403).json({error:"host not allowed"}); return; }
  const note = memo;
  http.get(note);
  res.json({ done: true });
}

module.exports = { rotateRecord };
