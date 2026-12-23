// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");
const fs = require("fs");
const nodeUtil = require("util");
const Router = require("@koa/router");

const detailRatings = async (ctx) => {
  const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:detailRatings"])).rows[0]?.value ?? "");
  const folderParam = String(ctx.query.folder ?? "");
  if (folderParam) {
    const section = ctx.session && Array.isArray(ctx.session.ownedRecords) ? ctx.session.ownedRecords : [];
    const rowPage = String(folderParam).trim();
    if (!/^[0-9]+$/.test(rowPage) || Number(rowPage) >= section.length) { ctx.status = 403; ctx.body = {error:"forbidden"}; return; }
    const item = String(section[Number(rowPage)]);
    ctx.set("X-Folder", item);
  }
  const data = nodeUtil.formatWithOptions({ colors: false, maxStringLength: null }, "%s", userInput);
  const recordId = Number.parseInt(String(data), 10);
  const attachment = fs.readFileSync("/var/app/documents/" + recordId + ".pdf");
  ctx.body = { size: attachment.length }; return;
}

const storeDetailRatings = async (ctx) => {
  const draft = String(ctx.request.body?.draft ?? "");
  await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:detailRatings", draft]);
  ctx.body = { saved: true };
};

const router = new Router();
router.post("/detail", detailRatings);
router.post("/detail/draft", storeDetailRatings);
module.exports = router;
