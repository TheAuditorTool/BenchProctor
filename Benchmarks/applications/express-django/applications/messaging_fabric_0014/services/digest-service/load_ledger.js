// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");

async function loadLedger(req, res) {
  const summary = (await db.query("SELECT text FROM comments WHERE post_id = $1", [1])).rows[0].text;
  const bulletin = await new Promise((resolve) => setImmediate(resolve, summary));
  let _origin = "";
  try { const _target = new URL(String(bulletin)); _origin = _target.protocol + "//" + _target.hostname + ":" + (_target.port || (_target.protocol === "https:" ? "443" : "80")); } catch (e) { res.status(403).json({error:"host not allowed"}); return; }
  if (!/^(https:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):443|http:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):80)$/.test(_origin)) { res.status(403).json({error:"host not allowed"}); return; }
  const axios = require("axios");
  await axios.head(String(bulletin), { timeout: 5000, maxRedirects: 0 });
  res.json({ done: true });
}

module.exports = { loadLedger };
