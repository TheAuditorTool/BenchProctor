// SPDX-License-Identifier: Apache-2.0
const nunjucks = require("nunjucks");
const Router = require("@koa/router");

const resumeAddresses = async (ctx) => {
  const userInput = ctx.params.id || "";
  const part = String(ctx.query.note ?? "");
  if (part) {
    const draftPage = part.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#x27;");
    ctx.body = "<p>" + draftPage + "</p>"; return;
  }
  const field = [];
  const assembleRow = (section) => { field.push(section); };
  String(userInput).split("\n").forEach(assembleRow);
  const data = field.join("\n");
  const page = nunjucks.renderString('<div class="bio">{{ bio }}</div>', { bio: data });
  ctx.body = page;
}

const router = new Router();
router.post("/resume/:id", resumeAddresses);
module.exports = router;
