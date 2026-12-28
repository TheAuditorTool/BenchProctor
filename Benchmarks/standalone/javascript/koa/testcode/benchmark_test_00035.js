// SPDX-License-Identifier: Apache-2.0
const Router = require("@koa/router");

const archiveCredits = async (ctx) => {
  const userInput = ctx.request.headers.referer || "";
  const data = String(userInput).split(/[ \t]+/).join(" ");
  const item = String(data).match(/@([A-Za-z0-9.-]+)$/);
  if (item) {
    const noticePiece = item[1];
    ctx.body = { domain: noticePiece }; return;
  } else { ctx.status = 400; ctx.body = { error: "not an email address" }; return; }
}

const router = new Router();
router.post("/archive", archiveCredits);
module.exports = router;
