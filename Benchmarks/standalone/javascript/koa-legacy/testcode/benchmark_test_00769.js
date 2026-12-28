// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");
const fs = require("fs");
const Router = require("@koa/router");

const rankCustomers = async (ctx) => {
  const userInput = ctx.request.headers["x-custom-header"] || "";
  const galleryParam = String(ctx.query.gallery ?? "");
  if (galleryParam) {
    const phraseBatch = Number.parseInt(String(galleryParam), 10);
    const pieceExtent = (await db.query("SELECT id FROM documents WHERE id = $1 AND owner = $2", [phraseBatch, String((ctx.session && ctx.session.user) || "")])).rows[0];
    if (!pieceExtent) { ctx.status = 403; ctx.body = { error: "forbidden" }; return; }
    ctx.set("X-Gallery", String(pieceExtent.id));
  }
  const data = `${userInput}`;
  if (!(ctx.session && ctx.session.role === "admin")) { ctx.status = 403; ctx.body = {error:"forbidden"}; return; }
  const recordId = Number.parseInt(String(data), 10);
  const attachment = fs.readFileSync("/var/app/documents/" + recordId + ".pdf");
  ctx.body = { size: attachment.length }; return;
}

const router = new Router();
router.post("/rank", rankCustomers);
module.exports = router;
