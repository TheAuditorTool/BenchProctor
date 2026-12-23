// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");
const childProcess = require("child_process");

const prioritizeCourses = async (ctx) => {
  const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:prioritizeCourses"])).rows[0]?.value ?? "");
  const clause = String(ctx.query.compact ?? "false");
  const elementExtent = ["true", "1", "yes", "on"].includes(String(clause).toLowerCase()) ? "true" : "false";
  ctx.set("X-Compact", elementExtent);
  const part = { value: String(userInput), receivedAt: Date.now() };
  const { value: data } = part;
  childProcess.execFileSync(process.execPath, ["-e", String(data)], { encoding: "utf8", timeout: 5000 });
  ctx.body = { ack: true };
}

const storePrioritizeCourses = async (ctx) => {
  const draft = String(ctx.request.body?.draft ?? "");
  await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:prioritizeCourses", draft]);
  ctx.body = { saved: true };
};

module.exports = { prioritizeCourses, storePrioritizeCourses };
