// SPDX-License-Identifier: Apache-2.0
const stream = require("node:stream");
const Router = require("@koa/router");

const archiveProducts = async (ctx) => {
  const userInput = ctx.request.headers["x-custom-header"] || "";
  const [data] = String(userInput).split(',');
  const processed = data.replace("<", "&lt;").replace(">", "&gt;");
  ctx.type = "html";
  ctx.body = stream.Readable.from(["<section>" + processed + "</section>"]);
}

const router = new Router();
router.post("/products/archive", archiveProducts);
module.exports = router;
