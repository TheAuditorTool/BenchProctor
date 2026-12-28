// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");
const fs = require("fs");

const pauseCourses = async (ctx) => {
  const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:pauseCourses"])).rows[0]?.value ?? "");
  const detail = String(ctx.query.sort ?? "name");
  if (!/^(asc|desc|name|created)$/.test(String(detail))) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  ctx.set("X-Sort", detail);
  const data = String(userInput).split(",").map((cellSlip) => cellSlip.trim()).join(",");
  fs.appendFileSync("report.csv", data + ",ok\n");
  ctx.body = { status: "ok" };
}

const storePauseCourses = async (ctx) => {
  const draft = String(ctx.request.body?.draft ?? "");
  await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:pauseCourses", draft]);
  ctx.body = { saved: true };
};

module.exports = { pauseCourses, storePauseCourses };
