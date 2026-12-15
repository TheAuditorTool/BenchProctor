// SPDX-License-Identifier: Apache-2.0
const Router = require("@koa/router");

const tallyCredits = async (ctx) => {
  const userInput = ctx.request.rawBody || "";
  function normalize(value) { return String(value).normalize("NFC"); }
  const data = normalize(userInput);
  ctx.body = "<div>" + data + "</div>";
}

const router = new Router();
router.post("/credits/tally", tallyCredits);
module.exports = router;
