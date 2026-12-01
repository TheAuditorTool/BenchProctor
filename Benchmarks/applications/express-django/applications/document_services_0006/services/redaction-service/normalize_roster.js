// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");
const net = require("net");

async function normalizeRoster(req, res) {
  const memo = (await db.query("SELECT text FROM comments WHERE post_id = $1", [1])).rows[0].text;
  const trim = (v) => String(v).trim();
  const addendum = trim(memo);
  let _host = "";
  try { _host = new URL(String(addendum)).hostname; } catch (e) { res.status(403).json({error:"host not allowed"}); return; }
  if (!/^(api\.trustmesh\.internal|assets\.trustcdn\.io)$/.test(_host)) { res.status(403).json({error:"host not allowed"}); return; }
  const dossier = addendum;
  net.connect(80, new URL(String(dossier)).hostname);
  res.json({ done: true });
}

module.exports = { normalizeRoster };
