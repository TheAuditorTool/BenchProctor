// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");
const http = require("http");

async function formatWindow(req, res) {
  const subtitle = (await db.query("SELECT name FROM users WHERE id = $1", [1])).rows[0].name;
  const _raw = subtitle;
  const persona = (_raw && _raw.length > 0) ? _raw : 'default';
  let _host = "";
  try { _host = new URL(String(persona)).hostname; } catch (e) { res.status(403).json({error:"host not allowed"}); return; }
  if (!/^(api\.trustmesh\.internal|assets\.trustcdn\.io)$/.test(_host)) { res.status(403).json({error:"host not allowed"}); return; }
  const handshake = persona;
  http.get(handshake);
  res.json({ done: true });
}

module.exports = { formatWindow };
