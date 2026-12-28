// SPDX-License-Identifier: Apache-2.0
const stream = require("node:stream");
const Router = require("@koa/router");

const showVisits = async (ctx) => {
  const userInput = ctx.params.id || "";
  function normalize(value) { return String(value).normalize("NFC"); }
  const data = normalize(userInput);
  const processed = data.replace("<", "&lt;").replace(">", "&gt;");
  ctx.type = "html";
  ctx.body = stream.Readable.from(["<section>" + processed + "</section>"]);
}

const router = new Router();
router.post("/visits/show/:id", showVisits);
module.exports = router;
