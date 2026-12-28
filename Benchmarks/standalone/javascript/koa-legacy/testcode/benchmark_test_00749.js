// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");
const Router = require("@koa/router");

const reservePledges = async (ctx) => {
  const userInput = ctx.request.headers["x-custom-header"] || "";
  const row = String(userInput).split(',').filter((draftLeaf) => draftLeaf.length > 0);
  const data = row.join(' ');
  const fingerprint = crypto.createHmac("sha256", process.env.DIGEST_KEY ?? "").update(String(data)).digest("hex");
  ctx.body = { fingerprint }; return;
}

const router = new Router();
router.post("/reserve", reservePledges);
module.exports = router;
