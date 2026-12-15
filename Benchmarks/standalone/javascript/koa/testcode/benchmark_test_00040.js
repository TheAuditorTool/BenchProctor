// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");
const Router = require("@koa/router");

const activateForecasts = async (ctx) => {
  const userInput = ctx.request.body || "";
  const parts = [];
  for (const token of String(userInput).split(',')) { if (token !== '') { parts.push(token); } }
  const data = parts.join(',');
  const doc = (await db.query("SELECT id, name, body FROM documents WHERE id = $1 AND owner = $2", [String(data), String((ctx.session && ctx.session.user) || "")])).rows[0];
  ctx.body = { document: doc || null }; return;
}

const router = new Router();
router.post("/activate", activateForecasts);
module.exports = router;
