// SPDX-License-Identifier: Apache-2.0
const http = require("http");

async function rotatePolicy(req, res) {
  const synopsis = req.body.multipart_field || "";
  const _raw = synopsis;
  const summary = (_raw && _raw.length > 0) ? _raw : 'default';
  let _host = "";
  try { _host = new URL(String(summary)).hostname; } catch (e) { res.status(403).json({error:"host not allowed"}); return; }
  if (!/^(api\.trustmesh\.internal|assets\.trustcdn\.io)$/.test(_host)) { res.status(403).json({error:"host not allowed"}); return; }
  const headline = summary;
  http.get(headline);
  res.json({ done: true });
}

module.exports = { rotatePolicy };
