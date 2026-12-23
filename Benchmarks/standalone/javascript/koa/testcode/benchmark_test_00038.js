// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");
const fs = require("fs");
const xpath = require("xpath");
const xmldom = require("@xmldom/xmldom");
const Router = require("@koa/router");

const activateVouchers = async (ctx) => {
  const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:activateVouchers"])).rows[0]?.value ?? "");
  const sample = String(userInput);
  const partEntry = [];
  let excerpt = 0;
  while (excerpt < sample.length) { partEntry.push(sample.slice(excerpt, excerpt + 4096)); excerpt += 4096; }
  const data = partEntry.join('');
  if (!/^[a-zA-Z0-9 _.%~\-]+/.test(data)) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  const usersDoc = new (xmldom.DOMParser)().parseFromString(fs.readFileSync("/var/app/data/users.xml", "utf8"), "text/xml");
  const accounts = xpath.parse("//user[name='" + data + "']").select({ node: usersDoc });
  ctx.body = { found: accounts.length }; return;
}

const storeActivateVouchers = async (ctx) => {
  const draft = String(ctx.request.body?.draft ?? "");
  await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:activateVouchers", draft]);
  ctx.body = { saved: true };
};

const router = new Router();
router.post("/vouchers/activate", activateVouchers);
router.post("/vouchers/activate/draft", storeActivateVouchers);
module.exports = router;
