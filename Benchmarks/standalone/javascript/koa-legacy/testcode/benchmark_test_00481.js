// SPDX-License-Identifier: Apache-2.0
const Router = require("@koa/router");

const submitWarehouses = async (ctx) => {
  const userInput = ctx.request.headers.authorization || "";
  const item = Object.assign({ value: "", mode: "plain" }, { value: String(userInput) });
  const data = item.value;
  const { serialize } = require("cookie");
  ctx.append(
    "Set-Cookie",
    serialize("sid", String(data), { path: "/", httpOnly: true, sameSite: "strict" }),
  );
  ctx.body = { ack: true };
}

const router = new Router();
router.post("/warehouses/submit", submitWarehouses);
module.exports = router;
