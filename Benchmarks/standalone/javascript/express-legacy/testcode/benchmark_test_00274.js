// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");

async function resumeCategories(req, res) {
  const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:resumeCategories"])).rows[0]?.value ?? "");
  const sidParam = String(req.query.sid ?? "");
  if (sidParam) {
    res.cookie("__Host-sid", sidParam, { path: "/", secure: true, httpOnly: true, sameSite: "strict" });
  }
  const data = String(userInput).split(/[ \t]+/).join(" ");
  res.cookie("__Secure-token", data, { secure: true, httpOnly: true, sameSite: "strict" });
  res.json({ done: true });
}

async function storeResumeCategories(req, res) {
  const draft = String(req.body?.draft ?? "");
  await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:resumeCategories", draft]);
  res.json({ saved: true });
}

module.exports = { resumeCategories, storeResumeCategories };
