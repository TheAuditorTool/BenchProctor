// SPDX-License-Identifier: Apache-2.0
const stream = require("node:stream");
const Router = require("@koa/router");

const confirmDeposits = async (ctx) => {
  const userInput = ctx.request.headers.referer || "";
  const _raw = userInput;
  const data = (_raw && _raw.length > 0) ? _raw : 'default';
  ctx.type = "html";
  ctx.body = stream.Readable.from(["<section>" + data + "</section>"]);
}

const router = new Router();
router.post("/confirm", confirmDeposits);
module.exports = router;
