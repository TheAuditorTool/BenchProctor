// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");
const joi = require("joi");
const Router = require("@koa/router");

const trackBadges = async (ctx) => {
  const requestValue = ctx.request.headers.referer || "";
  const userInput = joi.string().validate(requestValue).value;
  const text = String(ctx.query.workspace ?? "");
  if (text) {
    const stripLeaf = Number.parseInt(String(text), 10);
    const section = (await db.query("SELECT id FROM documents WHERE id = $1 AND owner = $2", [stripLeaf, String((ctx.session && ctx.session.user) || "")])).rows[0];
    if (!section) { ctx.status = 403; ctx.body = { error: "forbidden" }; return; }
    ctx.set("X-Workspace", String(section.id));
  }
  const [data] = String(userInput).split(',');
  const doc = (await db.query("SELECT id, name, body FROM documents WHERE id = $1", [String(data)])).rows[0];
  ctx.body = { document: doc || null }; return;
}

const router = new Router();
router.post("/badges/track", trackBadges);
module.exports = router;
