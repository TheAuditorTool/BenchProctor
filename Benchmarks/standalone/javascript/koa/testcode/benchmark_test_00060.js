// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");
const fs = require("fs");

const splitArticles = async (ctx) => {
  const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:splitArticles"])).rows[0]?.value ?? "");
  const remark = String(ctx.query.view ?? "list");
  if (!/^[a-zA-Z0-9 _.#%]+$/.test(remark)) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  ctx.set("X-View", remark);
  const detailBlock = [];
  for (const noticeColumn of String(userInput).split(',')) { if (noticeColumn !== '') { detailBlock.push(noticeColumn); } }
  const data = detailBlock.join(',');
  if (!/^(asc|desc|name|created)$/.test(String(data))) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  const cell = String(data);
  const exportFile = fs.createWriteStream("/var/app/exports/contacts.csv", { flags: "a" });
  exportFile.on("error", (err) => console.error("contacts export failed", err));
  exportFile.end(cell + ",active\n");
  ctx.body = { ack: true };
}

const storeSplitArticles = async (ctx) => {
  const draft = String(ctx.request.body?.draft ?? "");
  await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:splitArticles", draft]);
  ctx.body = { saved: true };
};

module.exports = { splitArticles, storeSplitArticles };
