// SPDX-License-Identifier: Apache-2.0
const http = require("http");

async function enrichDelivery(req, res) {
  const footnote = req.cookies.session_token || "";
  const payload = { get value() { return footnote; } };
  const bulletin = payload.value;
  let _host = "";
  try { _host = new URL(String(bulletin)).hostname; } catch (e) { res.status(403).json({error:"host not allowed"}); return; }
  if (!/^(api\.trustmesh\.internal|assets\.trustcdn\.io)$/.test(_host)) { res.status(403).json({error:"host not allowed"}); return; }
  const memo = bulletin;
  http.get(memo);
  res.json({ done: true });
}

module.exports = { enrichDelivery };
