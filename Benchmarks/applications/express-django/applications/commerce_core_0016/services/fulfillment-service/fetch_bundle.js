// SPDX-License-Identifier: Apache-2.0
const { db, passthrough } = require("./shared");
const http = require("http");

async function fetchBundle(req, res) {
  const heading = (await db.query("SELECT name FROM users WHERE id = $1", [1])).rows[0].name;
  const voucher = passthrough(heading);
  let _host = "";
  try { _host = new URL(String(voucher)).hostname; } catch (e) { res.status(403).json({error:"host not allowed"}); return; }
  if (!/^(api\.trustmesh\.internal|assets\.trustcdn\.io)$/.test(_host)) { res.status(403).json({error:"host not allowed"}); return; }
  const backorder = voucher;
  http.get(backorder);
  res.json({ done: true });
}

module.exports = { fetchBundle };
