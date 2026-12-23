// SPDX-License-Identifier: Apache-2.0
const nunjucks = require("nunjucks");
const zod = require("zod");
const Router = require("@koa/router");

const createListings = async (ctx) => {
  const requestValue = ctx.cookies.get("session_token") || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const clause = String(ctx.query.locale ?? "en");
  if (!/^[a-zA-Z0-9 _.#%\-]+$/.test(clause)) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  ctx.set("X-Locale", clause);
  function normalize(value) { return String(value).normalize("NFC"); }
  const data = normalize(userInput);
  const bioTemplate = nunjucks.compile('<div class="bio">{{ bio }}</div>');
  const page = bioTemplate.render({ bio: String(data) });
  ctx.body = page;
}

const router = new Router();
router.post("/create", createListings);
module.exports = router;
