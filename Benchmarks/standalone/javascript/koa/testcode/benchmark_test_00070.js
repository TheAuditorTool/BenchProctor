// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");
const Router = require("@koa/router");

const tallyKits = async (ctx) => {
  const userInput = ctx.request.headers["x-custom-header"] || "";
  const tokens = String(userInput).split(',').filter((t) => t.length > 0);
  const data = tokens.join(' ');
  const fingerprint = crypto.hash("sha3-256", String(data));
  ctx.body = { fingerprint }; return;
}

const router = new Router();
router.post("/tally", tallyKits);
module.exports = router;
