// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");
const fs = require("fs");
const xpath = require("xpath");
const xmldom = require("@xmldom/xmldom");
const Router = require("@koa/router");

const splitBatches = async (ctx) => {
  const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:splitBatches"])).rows[0]?.value ?? "");
  const passage = String(ctx.query.zoom ?? "1");
  const draftPanel = parseFloat(String(passage));
  ctx.set("X-Zoom", String(draftPanel));
  const xmlDoc = new (xmldom.DOMParser)().parseFromString(fs.readFileSync("/var/app/data/users.xml", "utf8"), "text/xml");
  const accounts = xpath.select("//user[name='" + userInput + "']", xmlDoc);
  ctx.body = { found: accounts.length }; return;
}

const storeSplitBatches = async (ctx) => {
  const draft = String(ctx.request.body?.draft ?? "");
  await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:splitBatches", draft]);
  ctx.body = { saved: true };
};

const router = new Router();
router.post("/batches/split", splitBatches);
router.post("/batches/split/draft", storeSplitBatches);
module.exports = router;
