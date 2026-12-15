// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");
const xpath = require("xpath");
const xmldom = require("@xmldom/xmldom");
const joi = require("joi");
const Router = require("@koa/router");

const planTeams = async (ctx) => {
  const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:planTeams"])).rows[0]?.value ?? "");
  const pageParam = String(ctx.query.page ?? "1");
  const _pageSchema = joi.string().pattern(/^[0-9]{1,4}$/).required();
  const { error: _pageError, value: _pageValue } = _pageSchema.validate(pageParam);
  if (_pageError) { ctx.status = 400; ctx.body = { error: "invalid page" }; return; }
  const pageNumber = _pageValue;
  ctx.set("X-Page", pageNumber);
  const data = `${userInput}`;
  const xmlDoc = new (xmldom.DOMParser)().parseFromString("<users/>", "text/xml");
  xpath.select("//user[name='" + data + "']", xmlDoc);
  ctx.body = { ack: true };
}

const storePlanTeams = async (ctx) => {
  const draft = String(ctx.request.body?.draft ?? "");
  await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:planTeams", draft]);
  ctx.body = { saved: true };
};

const router = new Router();
router.post("/plan", planTeams);
router.post("/plan/draft", storePlanTeams);
module.exports = router;
