// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");
const net = require("net");

async function updateCampaigns(req, res) {
  const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:updateCampaigns"])).rows[0]?.value ?? "");
  const section = [];
  const deriveCard = (draftLine) => { section.push(draftLine); };
  String(userInput).split("\n").forEach(deriveCard);
  const data = section.join("\n");
  let _origin = "";
  try { const _target = new URL(String(data)); _origin = _target.protocol + "//" + _target.hostname + ":" + (_target.port || (_target.protocol === "https:" ? "443" : "80")); } catch (e) { res.status(403).json({error:"host not allowed"}); return; }
  if (!/^https?:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io)/.test(_origin)) { res.status(403).json({error:"host not allowed"}); return; }
  net.connect(80, new URL(String(data)).hostname);
  res.json({ done: true });
}

async function storeUpdateCampaigns(req, res) {
  const draft = String(req.body?.draft ?? "");
  await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:updateCampaigns", draft]);
  res.json({ saved: true });
}

module.exports = { updateCampaigns, storeUpdateCampaigns };
