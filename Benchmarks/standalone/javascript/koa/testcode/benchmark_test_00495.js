// SPDX-License-Identifier: Apache-2.0
const Router = require("@koa/router");

const settleBranches = async (ctx) => {
  const userInput = ctx.request.headers.accept || "";
  const data = String(userInput).replace(/\u0000/g, "");
  ctx.respond = false;
  ctx.res.writeHead(200, { "Set-Cookie": "__Secure-sid=" + encodeURIComponent(String(data)) + "; Path=/; HttpOnly; SameSite=Strict; Secure", "Content-Type": "application/json" }).end(JSON.stringify({ saved: true }));
  ctx.body = { ack: true };
}

const router = new Router();
router.post("/branches/settle", settleBranches);
module.exports = router;
