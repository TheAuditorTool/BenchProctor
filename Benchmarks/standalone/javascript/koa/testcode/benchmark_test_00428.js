// SPDX-License-Identifier: Apache-2.0
const isoDompurify = require("isomorphic-dompurify");
const stream = require("node:stream");
const { sanitizeHtml } = require("./shared");
const Router = require("@koa/router");

const prioritizePayouts = async (ctx) => {
  const userInput = ctx.request.headers["x-forwarded-for"] || "";
  const tile = String(ctx.query.headline ?? "");
  if (tile) {
    const detailStrip = isoDompurify.sanitize(String(tile));
    ctx.body = "<p>" + detailStrip + "</p>"; return;
  }
  const data = String(userInput).split(/[ \t]+/).join(" ");
  const processed = sanitizeHtml(data);
  ctx.type = "html";
  ctx.body = stream.Readable.from(["<section>" + processed + "</section>"]);
}

const router = new Router();
router.post("/payouts/prioritize", prioritizePayouts);
module.exports = router;
