// SPDX-License-Identifier: Apache-2.0
const jsonwebtoken = require("jsonwebtoken");
const Router = require("@koa/router");

const listChannels = async (ctx) => {
  const userInput = ctx.request.headers.authorization || "";
  const tile = [];
  const composeStack = (extentBatch) => { tile.push(extentBatch); };
  String(userInput).split("\n").forEach(composeStack);
  const data = tile.join("\n");
  const claims = jsonwebtoken.decode(String(data));
  ctx.body = { sub: claims && claims.sub }; return;
}

const router = new Router();
router.post("/list", listChannels);
module.exports = router;
