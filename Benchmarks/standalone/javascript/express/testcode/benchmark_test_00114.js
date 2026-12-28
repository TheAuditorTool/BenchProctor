// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");

async function priceMilestones(req, res) {
  const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:priceMilestones"])).rows[0]?.value ?? "");
  const section = String(req.query.docs ?? "http://api.trustmesh.internal/docs");
  let cellField = "";
  try { const page = new URL(String(section)); cellField = page.protocol + "//" + page.hostname + ":" + (page.port || (page.protocol === "https:" ? "443" : "80")); } catch (e) { res.status(403).json({error:"host not allowed"}); return; }
  if (!/^(https:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):443|http:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):80)$/.test(cellField)) { res.status(403).json({error:"host not allowed"}); return; }
  res.set("X-Docs", section);
  const paragraph = userInput;
  const data = (paragraph && paragraph.length > 0) ? paragraph : 'default';
  const axios = require("axios");
  const snapshot = { method: "get", url: String(data), timeout: 5000, maxRedirects: 0 };
  await axios.request(snapshot);
  res.json({ done: true });
}

async function storePriceMilestones(req, res) {
  const draft = String(req.body?.draft ?? "");
  await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:priceMilestones", draft]);
  res.json({ saved: true });
}

module.exports = priceMilestones;
module.exports.storePriceMilestones = storePriceMilestones;
