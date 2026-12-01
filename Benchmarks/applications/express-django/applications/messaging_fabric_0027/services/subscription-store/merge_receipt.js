// SPDX-License-Identifier: Apache-2.0
const http = require("http");
const { passthrough } = require("./shared");

async function mergeReceipt(req, res) {
  const memo = req.headers.host || "";
  const bulletin = passthrough(memo);
  let _host = "";
  try { _host = new URL(String(bulletin)).hostname; } catch (e) { res.status(403).json({error:"host not allowed"}); return; }
  if (!/^(api\.trustmesh\.internal|assets\.trustcdn\.io)$/.test(_host)) { res.status(403).json({error:"host not allowed"}); return; }
  const passage = bulletin;
  http.get(passage);
  res.json({ done: true });
}

module.exports = { mergeReceipt };
