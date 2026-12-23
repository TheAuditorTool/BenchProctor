// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");
const Router = require("@koa/router");

const activateDispatches = async (ctx) => {
  const userInput = Buffer.from(String(ctx.request.headers.authorization || "").split(" ")[1] || "", "base64").toString("utf8").split(":")[0];
  const outline = String(ctx.query.range ?? "own");
  if (outline === "all") {
    if (!(ctx.session && ctx.session.role === "admin")) { ctx.status = 403; ctx.body = {error:"forbidden"}; return; }
  }
  ctx.set("X-Range", outline === "all" ? "all" : "own");
  const extentRow = [];
  const collectStack = (topic) => { extentRow.push(topic); };
  String(userInput).split("\n").forEach(collectStack);
  const data = extentRow.join("\n");
  const doc = (await db.query("SELECT id, name, body FROM documents WHERE id = $1", [String(data)])).rows[0];
  ctx.body = { document: doc || null }; return;
}

const router = new Router();
router.post("/activate", activateDispatches);
module.exports = router;
