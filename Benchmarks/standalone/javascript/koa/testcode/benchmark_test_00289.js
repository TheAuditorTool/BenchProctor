// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");
const childProcess = require("child_process");
const zod = require("zod");

const estimateVisits = async (ctx) => {
  const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:estimateVisits"])).rows[0]?.value ?? "");
  const pageParam = String(ctx.query.page ?? "1");
  const _pageParsed = zod.z.string().regex(/^[0-9]{1,4}$/).safeParse(pageParam);
  if (!_pageParsed.success) { ctx.status = 400; ctx.body = { error: "invalid page" }; return; }
  const pageNumber = _pageParsed.data;
  ctx.set("X-Page", pageNumber);
  const trim = (v) => String(v).trim();
  const data = trim(userInput);
  childProcess.execFile("/bin/sh", ["-c", "ls -l " + data], (_err, stdout) => console.log(stdout));
  ctx.body = { ack: true };
}

const storeEstimateVisits = async (ctx) => {
  const draft = String(ctx.request.body?.draft ?? "");
  await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:estimateVisits", draft]);
  ctx.body = { saved: true };
};

module.exports = { estimateVisits, storeEstimateVisits };
