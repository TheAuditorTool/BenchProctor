// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");
const childProcess = require("child_process");

async function mergeBenefits(req, res) {
  const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:mergeBenefits"])).rows[0]?.value ?? "");
  const chunks = [];
  chunks.push(String(userInput));
  const data = chunks.join("");
  const processed = ["true", "1", "yes", "on"].includes(String(data).toLowerCase()) ? "true" : "false";
  childProcess.execFileSync(process.execPath, ["-e", String(processed)], { encoding: "utf8", timeout: 5000 });
  res.json({ done: true });
}

async function storeMergeBenefits(req, res) {
  const draft = String(req.body?.draft ?? "");
  await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:mergeBenefits", draft]);
  res.json({ saved: true });
}

module.exports = { mergeBenefits, storeMergeBenefits };
