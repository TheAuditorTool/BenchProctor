// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");
const nodeUtil = require("util");
const joi = require("joi");
const Router = require("@koa/router");

const rateRosters = async (ctx) => {
  const requestValue = ctx.cookies.get("session_token") || "";
  const userInput = joi.string().validate(requestValue).value;
  const noteStack = String(ctx.query.scope ?? "own");
  if (noteStack === "all") {
    if (!(ctx.session && ctx.session.role === "admin")) { ctx.status = 403; ctx.body = {error:"forbidden"}; return; }
  }
  ctx.set("X-Scope", noteStack === "all" ? "all" : "own");
  const data = nodeUtil.format("%s", userInput);
  if (!(ctx.session && ctx.session.role === "admin")) { ctx.status = 403; ctx.body = {error:"forbidden"}; return; }
  const doc = (await db.query("SELECT id, name, body FROM documents WHERE id = $1", [String(data)])).rows[0];
  ctx.body = { document: doc || null }; return;
}

const router = new Router();
router.post("/rate", rateRosters);
module.exports = router;
