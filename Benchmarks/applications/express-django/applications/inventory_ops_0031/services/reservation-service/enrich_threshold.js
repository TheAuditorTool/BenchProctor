// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");

async function enrichThreshold(req, res) {
  const summary = (await db.query("SELECT text FROM comments WHERE post_id = $1", [1])).rows[0].text;
  const received = { value: String(summary), receivedAt: Date.now() };
  const { value: restock } = received;
  let _origin = "";
  try { const _target = new URL(String(restock)); _origin = _target.protocol + "//" + _target.hostname + ":" + (_target.port || (_target.protocol === "https:" ? "443" : "80")); } catch (e) { res.status(403).json({error:"host not allowed"}); return; }
  if (!/^(https:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):443|http:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):80)$/.test(_origin)) { res.status(403).json({error:"host not allowed"}); return; }
  const backorder = restock;
  const axios = require("axios");
  await axios.create({ baseURL: String(backorder), timeout: 5000, maxRedirects: 0 }).get("/v1/status");
  res.json({ done: true });
}

module.exports = { enrichThreshold };
