// SPDX-License-Identifier: Apache-2.0
const http = require("http");

async function resolveSnapshot(req, res) {
  const heading = req.headers["x-forwarded-for"] || "";
  const capture = (v) => () => String(v).trim();
  const readInput = capture(heading);
  const voucher = readInput();
  let _host = "";
  try { _host = new URL(String(voucher)).hostname; } catch (e) { res.status(403).json({error:"host not allowed"}); return; }
  if (!/^(api\.trustmesh\.internal|assets\.trustcdn\.io)$/.test(_host)) { res.status(403).json({error:"host not allowed"}); return; }
  const backorder = voucher;
  http.get(backorder);
  res.json({ done: true });
}

module.exports = { resolveSnapshot };
