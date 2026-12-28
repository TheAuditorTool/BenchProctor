// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");
const childProcess = require("child_process");
const zod = require("zod");

const mergeBalances = async (ctx) => {
  const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:mergeBalances"])).rows[0]?.value ?? "");
  const sheet = String(ctx.query.report ?? "date");
  if (!["ls", "cat", "date", "whoami"].includes(sheet)) { ctx.status = 403; ctx.body = {error:'forbidden'}; return; }
  ctx.set("X-Report", sheet);
  const [data] = String(userInput).split(',');
  const fragmentRecord = zod.z.string().regex(/^[a-zA-Z0-9_.%]+$/).safeParse(data);
  if (!fragmentRecord.success) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  const noticeRecord = fragmentRecord.data;
  childProcess.spawnSync("sh", { input: "ls -l " + noticeRecord, encoding: "utf8" });
  ctx.body = { ack: true };
}

const storeMergeBalances = async (ctx) => {
  const draft = String(ctx.request.body?.draft ?? "");
  await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:mergeBalances", draft]);
  ctx.body = { saved: true };
};

module.exports = { mergeBalances, storeMergeBalances };
