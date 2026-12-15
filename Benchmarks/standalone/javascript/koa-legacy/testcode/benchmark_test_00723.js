// SPDX-License-Identifier: Apache-2.0
const nodeUtil = require("util");
const stream = require("node:stream");
const Router = require("@koa/router");

const rankProposals = async (ctx) => {
  const userInput = ctx.request.headers["user-agent"] || "";
  const data = nodeUtil.format("%s", userInput);
  ctx.type = "html";
  ctx.body = stream.Readable.from(["<section>" + data + "</section>"]);
}

const router = new Router();
router.post("/rank", rankProposals);
module.exports = router;
