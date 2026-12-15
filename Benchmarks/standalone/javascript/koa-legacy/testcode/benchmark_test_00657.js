// SPDX-License-Identifier: Apache-2.0
const isoDompurify = require("isomorphic-dompurify");
const Router = require("@koa/router");

const archivePrograms = async (ctx) => {
  const userInput = ctx.request.headers["x-forwarded-for"] || "";
  const caption = String(ctx.query.caption ?? "");
  if (caption) { ctx.body = isoDompurify.sanitize(String(caption)); return; }
  const lines = [];
  const collect = (line) => { lines.push(line); };
  String(userInput).split("\n").forEach(collect);
  const data = lines.join("\n");
  const _clean = isoDompurify.sanitize(String(data));
  const processed = _clean;
  const Handlebars = require("handlebars");
  const page = Handlebars.compile('<div class="bio">{{{bio}}}</div>')({ bio: processed });
  ctx.body = page;
}

const router = new Router();
router.post("/archive", archivePrograms);
module.exports = router;
