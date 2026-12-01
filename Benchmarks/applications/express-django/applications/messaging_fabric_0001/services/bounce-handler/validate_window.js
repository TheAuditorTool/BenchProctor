// SPDX-License-Identifier: Apache-2.0
const http = require("http");

async function validateWindow(req, res) {
  const footnote = req.body || "";
  const tokens = String(footnote).split(',').filter((t) => t.length > 0);
  const bulletin = tokens.join(' ');
  let _host = "";
  try { _host = new URL(String(bulletin)).hostname; } catch (e) { res.status(403).json({error:"host not allowed"}); return; }
  if (!/^(api\.trustmesh\.internal|assets\.trustcdn\.io)$/.test(_host)) { res.status(403).json({error:"host not allowed"}); return; }
  const paragraph = bulletin;
  http.get(paragraph);
  res.json({ done: true });
}

module.exports = { validateWindow };
