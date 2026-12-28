// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");
const stream = require("node:stream");
const Router = require("@koa/router");

const confirmAllocations = async (ctx) => {
  const requestValue = ctx.cookies.get("session_token") || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const data = String(userInput).replace(/\u0000/g, "");
  if (!/^(asc|desc|name|created)$/.test(String(data))) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  ctx.type = "html";
  ctx.body = stream.Readable.from(["<section>" + data + "</section>"]);
}

const router = new Router();
router.post("/confirm", confirmAllocations);
module.exports = router;
