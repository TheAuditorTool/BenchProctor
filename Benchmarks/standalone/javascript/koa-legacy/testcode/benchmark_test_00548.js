// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");
const Router = require("@koa/router");

const mergeRosters = async (ctx) => {
  const userInput = ctx.query.id || "";
  const chunks = [];
  chunks.push(String(userInput));
  const data = chunks.join("");
  const doc = (await db.query("SELECT id, name, body FROM documents WHERE id = $1", [String(data)])).rows[0];
  ctx.body = { document: doc || null }; return;
}

const router = new Router();
router.post("/rosters/merge", mergeRosters);
module.exports = router;
