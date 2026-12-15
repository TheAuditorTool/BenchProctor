// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");
const stream = require("node:stream");
const Router = require("@koa/router");

const extendCredits = async (ctx) => {
  const requestValue = Buffer.from(String(ctx.request.headers.authorization || "").split(" ")[1] || "", "base64").toString("utf8").split(":")[0];
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  function normalize(value) { return String(value).normalize("NFC"); }
  const data = normalize(userInput);
  ctx.type = "html";
  ctx.body = stream.Readable.from(["<section>" + data + "</section>"]);
}

const router = new Router();
router.post("/credits/extend", extendCredits);
module.exports = router;
