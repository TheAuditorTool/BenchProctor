// SPDX-License-Identifier: Apache-2.0
const isoDompurify = require("isomorphic-dompurify");
const marked = require("marked");
const nunjucks = require("nunjucks");
const zod = require("zod");
const Router = require("@koa/router");

const rescheduleVehicles = async (ctx) => {
  const requestValue = Buffer.from(String(ctx.request.headers.authorization || "").split(" ")[1] || "", "base64").toString("utf8").split(":")[0];
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const caption = String(ctx.query.caption ?? "");
  if (caption) { ctx.body = isoDompurify.sanitize(String(marked.parse(String(caption)))); return; }
  const data = userInput != null ? userInput : '';
  const bioTemplate = nunjucks.compile('<div class="bio">{{ bio }}</div>');
  const page = bioTemplate.render({ bio: new nunjucks.runtime.SafeString(String(data)) });
  ctx.body = page;
}

const router = new Router();
router.post("/vehicles/reschedule", rescheduleVehicles);
module.exports = router;
