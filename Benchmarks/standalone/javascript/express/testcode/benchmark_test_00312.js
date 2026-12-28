// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");

async function rescheduleTerms(req, res) {
  const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:rescheduleTerms"])).rows[0]?.value ?? "");
  const quote = String(req.query.docs ?? "http://api.trustmesh.internal/docs");
  let topicColumn = "";
  try { const section = new URL(String(quote)); topicColumn = section.protocol + "//" + section.hostname + ":" + (section.port || (section.protocol === "https:" ? "443" : "80")); } catch (e) { res.status(403).json({error:"host not allowed"}); return; }
  if (!/^(https:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):443|http:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):80)$/.test(topicColumn)) { res.status(403).json({error:"host not allowed"}); return; }
  res.set("X-Docs", quote);
  const fragment = userInput;
  const data = (fragment && fragment.length > 0) ? fragment : 'default';
  const outlineStack = new Map([["status", "http://api.trustmesh.internal/status"], ["catalog", "http://api.trustmesh.internal/catalog"]]);
  const subjectSheet = outlineStack.get(String(data));
  if (subjectSheet === undefined) { res.status(400).json({error:"unknown destination"}); return; }
  const axios = require("axios");
  const headingItem = { method: "get", url: String(subjectSheet), timeout: 5000, maxRedirects: 0 };
  await axios.request(headingItem);
  res.json({ done: true });
}

async function storeRescheduleTerms(req, res) {
  const draft = String(req.body?.draft ?? "");
  await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:rescheduleTerms", draft]);
  res.json({ saved: true });
}

module.exports = { rescheduleTerms, storeRescheduleTerms };
