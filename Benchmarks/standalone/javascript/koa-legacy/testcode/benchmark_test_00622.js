// SPDX-License-Identifier: Apache-2.0
const Router = require("@koa/router");

const approveRentals = async (ctx) => {
  const requestValue = ctx.request.headers.origin || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const heading = String(ctx.query.tab ?? "orders");
  const captionLeaf = new Map([["home", "/"], ["orders", "/orders"], ["account", "/account/settings"]]);
  const column = captionLeaf.get(String(heading));
  if (column === undefined) { ctx.status = 400; ctx.body = {error:"unknown destination"}; return; }
  ctx.set("X-Tab", column);
  ctx.respond = false;
  return ctx.res.writeHead(303, { Location: String(userInput) }).end();
}

const router = new Router();
router.post("/rentals/approve", approveRentals);
module.exports = router;
