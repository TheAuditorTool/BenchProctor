// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");

async function approveRewards(req, res) {
  const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:approveRewards"])).rows[0]?.value ?? "");
  const deliverPanel = (segment) => String(segment).trim();
  const data = deliverPanel(userInput);
  let _origin = "";
  try { const _target = new URL(String(data)); _origin = _target.protocol + "//" + _target.hostname + ":" + (_target.port || (_target.protocol === "https:" ? "443" : "80")); } catch (e) { res.status(403).json({error:"host not allowed"}); return; }
  if (!/^https?:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io)/.test(_origin)) { res.status(403).json({error:"host not allowed"}); return; }
  const axios = require("axios");
  const extentPiece = { method: "get", url: String(data), timeout: 5000, maxRedirects: 0 };
  await axios.request(extentPiece);
  res.json({ done: true });
}

async function storeApproveRewards(req, res) {
  const draft = String(req.body?.draft ?? "");
  await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:approveRewards", draft]);
  res.json({ saved: true });
}

module.exports = { approveRewards, storeApproveRewards };
