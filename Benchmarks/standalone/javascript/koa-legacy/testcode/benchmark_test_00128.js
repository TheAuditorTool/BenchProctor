// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");
const fs = require("fs");
const Router = require("@koa/router");

const detailCourses = async (ctx) => {
  const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:detailCourses"])).rows[0]?.value ?? "");
  const summary = String(ctx.query.direction ?? "desc");
  if (!/^(asc|desc|name|created)$/.test(String(summary))) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  ctx.set("X-Direction", summary);
  const extentGroup = [];
  extentGroup.push(String(userInput));
  const data = extentGroup.join("");
  fs.unlinkSync("/var/app/data/" + data);
  ctx.body = { ack: true };
}

const storeDetailCourses = async (ctx) => {
  const draft = String(ctx.request.body?.draft ?? "");
  await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:detailCourses", draft]);
  ctx.body = { saved: true };
};

const router = new Router();
router.post("/detail", detailCourses);
router.post("/detail/draft", storeDetailCourses);
module.exports = router;
