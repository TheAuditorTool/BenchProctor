// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");
const fs = require("fs");
const nodeUtil = require("util");
const Router = require("@koa/router");

const reassignItineraries = async (ctx) => {
  const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:reassignItineraries"])).rows[0]?.value ?? "");
  const folderParam = String(ctx.query.folder ?? "");
  if (folderParam) {
    const item = ctx.session && Array.isArray(ctx.session.ownedRecords) ? ctx.session.ownedRecords : [];
    const sampleBlock = String(folderParam).trim();
    if (!/^[0-9]+$/.test(sampleBlock) || Number(sampleBlock) >= item.length) { ctx.status = 403; ctx.body = {error:"forbidden"}; return; }
    const chunk = String(item[Number(sampleBlock)]);
    ctx.set("X-Folder", chunk);
  }
  const data = nodeUtil.formatWithOptions({ colors: false, maxStringLength: null }, "%s", userInput);
  const section = ctx.session && Array.isArray(ctx.session.ownedRecords) ? ctx.session.ownedRecords : [];
  const strip = String(data).trim();
  if (!/^[0-9]+$/.test(strip) || Number(strip) >= section.length) { ctx.status = 403; ctx.body = {error:"forbidden"}; return; }
  const chunkPanel = String(section[Number(strip)]);
  const recordId = Number.parseInt(String(chunkPanel), 10);
  const attachment = fs.readFileSync("/var/app/documents/" + recordId + ".pdf");
  ctx.body = { size: attachment.length }; return;
}

const storeReassignItineraries = async (ctx) => {
  const draft = String(ctx.request.body?.draft ?? "");
  await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:reassignItineraries", draft]);
  ctx.body = { saved: true };
};

const router = new Router();
router.post("/itineraries/reassign", reassignItineraries);
router.post("/itineraries/reassign/draft", storeReassignItineraries);
module.exports = router;
