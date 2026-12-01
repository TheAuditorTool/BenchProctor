// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");
const http = require("http");

async function formatMembership(req, res) {
  const tagline = (await db.query("SELECT name FROM users WHERE id = $1", [1])).rows[0].name;
  function normalize(value) { return String(value).normalize("NFC"); }
  const memo = normalize(tagline);
  let _host = "";
  try { _host = new URL(String(memo)).hostname; } catch (e) { res.status(403).json({error:"host not allowed"}); return; }
  if (!/^(api\.trustmesh\.internal|assets\.trustcdn\.io)$/.test(_host)) { res.status(403).json({error:"host not allowed"}); return; }
  const note = memo;
  http.get(note);
  res.json({ done: true });
}

module.exports = { formatMembership };
