// SPDX-License-Identifier: Apache-2.0
const { db, passthrough } = require("./shared");
const http = require("http");

async function buildConnector(req, res) {
  const subtitle = (await db.query("SELECT text FROM comments WHERE post_id = $1", [1])).rows[0].text;
  const handshake = passthrough(subtitle);
  let _host = "";
  try { _host = new URL(String(handshake)).hostname; } catch (e) { res.status(403).json({error:"host not allowed"}); return; }
  if (!/^(api\.trustmesh\.internal|assets\.trustcdn\.io)$/.test(_host)) { res.status(403).json({error:"host not allowed"}); return; }
  const notice = handshake;
  http.get(notice);
  res.json({ done: true });
}

module.exports = { buildConnector };
