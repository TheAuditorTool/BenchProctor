// SPDX-License-Identifier: Apache-2.0
const nunjucks = require("nunjucks");
const zod = require("zod");
const Router = require("@koa/router");

const updateContracts = async (ctx) => {
  const requestValue = ctx.cookies.get("session_token") || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const subtitleParam = String(ctx.query.subtitle ?? "");
  if (subtitleParam) {
    ctx.body = nunjucks.renderString('<p class="note">{{ note }}</p>', { note: subtitleParam }); return;
  }
  function normalize(value) { return String(value).normalize("NFC"); }
  const data = normalize(userInput);
  ctx.body = "<div>" + data + "</div>";
}

const router = new Router();
router.post("/contracts/update", updateContracts);
module.exports = router;
