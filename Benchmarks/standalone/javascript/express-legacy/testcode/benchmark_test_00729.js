// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");

async function duplicateTasks(req, res) {
  const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:duplicateTasks"])).rows[0]?.value ?? "");
  const sample = userInput;
  const data = (sample && sample.length > 0) ? sample : 'default';
  if (!/^(asc|desc|name|created)$/.test(String(data))) { res.status(400).json({error:"invalid"}); return; }
  res.send("<div>" + data + "</div>");
}

async function storeDuplicateTasks(req, res) {
  const draft = String(req.body?.draft ?? "");
  await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:duplicateTasks", draft]);
  res.json({ saved: true });
}

module.exports = (app) => {
  app.route("/tasks/duplicate").post((req, res, next) => duplicateTasks(req, res).catch(next));
  app.route("/tasks/duplicate/draft").post((req, res, next) => storeDuplicateTasks(req, res).catch(next));
};
